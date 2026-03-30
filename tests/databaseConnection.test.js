const ORIGINAL_ENV = process.env;

const createProbeError = (message, code) => {
	const error = new Error(message);
	error.code = code;
	return error;
};

const loadDatabaseModule = ({
	nodeEnv = "development",
	rejectUnauthorized = true,
	env = {},
	probeHandler,
} = {}) => {
	process.env = {
		...ORIGINAL_ENV,
		DATABASE_URL: "",
		DATABASE_POOLER_URL: "",
		...env,
	};

	const probeAttempts = [];
	const createdClients = [];

	const postgresMock = jest.fn((connectionString, options) => {
		createdClients.push({ connectionString, options });

		const sqlTag = jest.fn(async () => {
			probeAttempts.push({
				connectionString,
				rejectUnauthorized:
					typeof options?.ssl === "object"
						? options.ssl.rejectUnauthorized
						: undefined,
			});

			if (typeof probeHandler === "function") {
				return probeHandler({ connectionString, options, attempts: probeAttempts });
			}

			return [];
		});

		sqlTag.unsafe = jest.fn(async () => []);
		sqlTag.begin = jest.fn(async (work) => work(sqlTag));

		return sqlTag;
	});

	let databaseModule;

	jest.resetModules();
	jest.isolateModules(() => {
		jest.doMock("postgres", () => postgresMock);
		jest.doMock("../app/config/constants", () => ({
			DATABASE_SSL_REJECT_UNAUTHORIZED: rejectUnauthorized,
			NODE_ENV: nodeEnv,
		}));

		databaseModule = require("../app/config/database");
	});

	return { ...databaseModule, postgresMock, probeAttempts, createdClients };
};

describe("database connectDatabase", () => {
	afterEach(() => {
		jest.clearAllMocks();
		jest.resetModules();
		process.env = ORIGINAL_ENV;
	});

	test("uses pooler first and does not probe primary when pooler succeeds", async () => {
		const poolerUrl =
			"postgresql://postgres.project:pass@aws-1-eu-west-2.pooler.supabase.com:6543/postgres";
		const primaryUrl = "postgresql://postgres:pass@db.project.supabase.co:5432/postgres";

		const { connectDatabase, probeAttempts } = loadDatabaseModule({
			env: {
				DATABASE_POOLER_URL: poolerUrl,
				DATABASE_URL: primaryUrl,
			},
			probeHandler: async () => [],
		});

		await connectDatabase();

		expect(probeAttempts).toEqual([
			{
				connectionString: poolerUrl,
				rejectUnauthorized: true,
			},
		]);
	});

	test("falls back to primary when pooler probe fails", async () => {
		const poolerUrl =
			"postgresql://postgres.project:pass@aws-1-eu-west-2.pooler.supabase.com:6543/postgres";
		const primaryUrl = "postgresql://postgres:pass@db.project.supabase.co:5432/postgres";

		const { connectDatabase, probeAttempts } = loadDatabaseModule({
			env: {
				DATABASE_POOLER_URL: poolerUrl,
				DATABASE_URL: primaryUrl,
			},
			probeHandler: async ({ connectionString }) => {
				if (connectionString === poolerUrl) {
					throw createProbeError("pooler dns failed", "ENOTFOUND");
				}

				return [];
			},
		});

		await connectDatabase();

		expect(probeAttempts).toEqual([
			{
				connectionString: poolerUrl,
				rejectUnauthorized: true,
			},
			{
				connectionString: primaryUrl,
				rejectUnauthorized: true,
			},
		]);
	});

	test("retries with relaxed TLS in non-production for Supabase connection", async () => {
		const poolerUrl =
			"postgresql://postgres.project:pass@aws-1-eu-west-2.pooler.supabase.com:6543/postgres";

		const { connectDatabase, probeAttempts } = loadDatabaseModule({
			nodeEnv: "development",
			rejectUnauthorized: true,
			env: {
				DATABASE_POOLER_URL: poolerUrl,
			},
			probeHandler: async ({ connectionString, options }) => {
				if (
					connectionString === poolerUrl &&
					typeof options?.ssl === "object" &&
					options.ssl.rejectUnauthorized === true
				) {
					throw createProbeError("self signed cert", "SELF_SIGNED_CERT_IN_CHAIN");
				}

				return [];
			},
		});

		await connectDatabase();

		expect(probeAttempts).toEqual([
			{
				connectionString: poolerUrl,
				rejectUnauthorized: true,
			},
			{
				connectionString: poolerUrl,
				rejectUnauthorized: false,
			},
		]);
	});

	test("throws clear error when no database connection strings are configured", async () => {
		const { connectDatabase, probeAttempts } = loadDatabaseModule({
			env: {
				DATABASE_URL: "   ",
				DATABASE_POOLER_URL: "  ",
			},
		});

		await expect(connectDatabase()).rejects.toThrow(
			"No database connection string is configured"
		);
		expect(probeAttempts).toEqual([]);
	});
});