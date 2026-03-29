const postgres = require("postgres");
const dns = require("dns").promises;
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

const createSqlClient = (connectionString) =>
	postgres(connectionString, {
		ssl:
			NODE_ENV === "production"
				? { rejectUnauthorized: DATABASE_SSL_REJECT_UNAUTHORIZED }
				: false,
		max: parsePositiveInteger(process.env.DATABASE_POOL_MAX, 20),
		connect_timeout: parsePositiveInteger(process.env.DATABASE_CONNECT_TIMEOUT_SEC, 10),
		idle_timeout: parsePositiveInteger(process.env.DATABASE_IDLE_TIMEOUT_SEC, 20),
	});

let sql = createSqlClient(process.env.DATABASE_URL);

const setSqlClient = (client) => {
	sql = client;
	module.exports.sql = sql;
};

const createIpv6FallbackConnectionString = async () => {
	const rawConnectionString = process.env.DATABASE_URL;
	if (!rawConnectionString) {
		return null;
	}

	const connectionUrl = new URL(rawConnectionString);
	const originalHost = connectionUrl.hostname;

	if (!originalHost.endsWith(".supabase.co")) {
		return null;
	}

	const ipv6Addresses = await dns.resolve6(originalHost);
	if (!ipv6Addresses || ipv6Addresses.length === 0) {
		return null;
	}

	connectionUrl.hostname = `[${ipv6Addresses[0]}]`;
	return connectionUrl.toString();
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
	try {
		await sql`select 1`;
	} catch (error) {
		if (error.code !== "ENOENT") {
			throw error;
		}

		const ipv6ConnectionString = await createIpv6FallbackConnectionString();
		if (!ipv6ConnectionString) {
			throw error;
		}

		setSqlClient(createSqlClient(ipv6ConnectionString));
		await sql`select 1`;
	}
};

module.exports = {
	sql,
	query,
	withTransaction,
	connectDatabase,
};
