const REQUIRED_ENV = [
	"DATABASE_URL",
	"GOOGLE_CLIENT_ID",
	"GOOGLE_CLIENT_SECRET",
	"GITHUB_CLIENT_ID",
	"GITHUB_CLIENT_SECRET",
	"JWT_SECRET",
];

const NODE_ENV = process.env.NODE_ENV || "development";

module.exports = {
	NODE_ENV,
	PORT: Number(process.env.PORT || 3000),
	FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
	JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
	JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "30d",
	REQUIRED_ENV,
};
