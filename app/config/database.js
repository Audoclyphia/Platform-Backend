const postgres = require("postgres");
const dns = require("dns").promises;
const { NODE_ENV } = require("./constants");

const createSqlClient = (connectionString) =>
	postgres(connectionString, {
		ssl: NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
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
	const rows = await sql.unsafe(text, params);
	return { rows };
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
	connectDatabase,
};
