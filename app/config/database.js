const postgres = require("postgres");
const {
	DATABASE_SSL_REJECT_UNAUTHORIZED,
	NODE_ENV,
} = require("./constants");

const parsePositiveInteger = (value, fallback) => {
	const parsed = Number(value);
	if (!Number.isFinite(parsed) || parsed <= 0) {
		return fallback;
	}

	return Math.floor(parsed);
};

const normalizeConnectionString = (value) => {
	if (typeof value !== "string") {
		return "";
	}

	return value.trim();
};

const TLS_ERROR_CODES = new Set([
	"SELF_SIGNED_CERT_IN_CHAIN",
	"DEPTH_ZERO_SELF_SIGNED_CERT",
	"UNABLE_TO_VERIFY_LEAF_SIGNATURE",
]);

const isSupabaseUrl = (connectionString) => {
	if (!connectionString) {
		return false;
	}

	try {
		const hostname = new URL(connectionString).hostname;
		return (
			hostname.endsWith(".supabase.co") ||
			hostname.endsWith(".pooler.supabase.com")
		);
	} catch {
		return false;
	}
};

const buildConnectionCandidates = () => {
	const poolerConnectionString = normalizeConnectionString(process.env.DATABASE_POOLER_URL);
	const primaryConnectionString = normalizeConnectionString(process.env.DATABASE_URL);
	const candidates = [];

	if (poolerConnectionString) {
		candidates.push(poolerConnectionString);
	}

	if (primaryConnectionString && primaryConnectionString !== poolerConnectionString) {
		candidates.push(primaryConnectionString);
	}

	return candidates;
};

const getInitialConnectionString = () => {
	const [firstCandidate] = buildConnectionCandidates();
	return firstCandidate || process.env.DATABASE_URL;
};

const shouldRetryWithRelaxedTls = (connectionString, error) =>
	NODE_ENV !== "production" &&
	TLS_ERROR_CODES.has(error.code) &&
	isSupabaseUrl(connectionString);

const createSqlClient = (connectionString, options = {}) =>
	postgres(connectionString, {
		ssl:
			NODE_ENV === "production" || isSupabaseUrl(connectionString)
				? {
					rejectUnauthorized: options.forceRelaxedSsl
						? false
						: DATABASE_SSL_REJECT_UNAUTHORIZED,
				}
				: false,
		max: parsePositiveInteger(process.env.DATABASE_POOL_MAX, 20),
		connect_timeout: parsePositiveInteger(process.env.DATABASE_CONNECT_TIMEOUT_SEC, 10),
		idle_timeout: parsePositiveInteger(process.env.DATABASE_IDLE_TIMEOUT_SEC, 20),
		types: {
			timestampWithoutTimezone: {
				from: 1114,
				parse: (value) => new Date(value + "Z"),
			},
		},
	});

let sql = createSqlClient(getInitialConnectionString());

const setSqlClient = (client) => {
	sql = client;
	module.exports.sql = sql;
};

const query = async (text, params = []) => {
	if (typeof text !== "string" || text.trim().length === 0) {
		throw new Error("Query text must be a non-empty string");
	}

	if (!Array.isArray(params)) {
		throw new Error("Query parameters must be provided as an array");
	}

	const rows = await sql.unsafe(text, params);
	return { rows };
};

const withTransaction = async (work) => {
	if (typeof work !== "function") {
		throw new Error("Transaction work must be a function");
	}

	return sql.begin(async (transactionSql) => {
		const transactionQuery = async (text, params = []) => {
			if (typeof text !== "string" || text.trim().length === 0) {
				throw new Error("Query text must be a non-empty string");
			}

			if (!Array.isArray(params)) {
				throw new Error("Query parameters must be provided as an array");
			}

			const rows = await transactionSql.unsafe(text, params);
			return { rows };
		};

		return work(transactionQuery);
	});
};

const connectDatabase = async () => {
	const connectionCandidates = buildConnectionCandidates();

	if (connectionCandidates.length === 0) {
		throw new Error("No database connection string is configured");
	}

	let lastError;

	for (const connectionString of connectionCandidates) {
		setSqlClient(createSqlClient(connectionString));

		try {
			await sql`select 1`;
			return;
		} catch (error) {
			lastError = error;

			if (!shouldRetryWithRelaxedTls(connectionString, error)) {
				continue;
			}

			setSqlClient(createSqlClient(connectionString, { forceRelaxedSsl: true }));

			try {
				await sql`select 1`;
				return;
			} catch (relaxedTlsError) {
				lastError = relaxedTlsError;
			}
		}
	}

	throw lastError;
};

module.exports = {
	sql,
	query,
	withTransaction,
	connectDatabase,
};
