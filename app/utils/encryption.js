const bcrypt = require("bcryptjs");

const PASSWORD_SALT_ROUNDS = Number(process.env.PASSWORD_SALT_ROUNDS || 12);

const hashPassword = async (plainTextPassword) => {
	return bcrypt.hash(plainTextPassword, PASSWORD_SALT_ROUNDS);
};

const verifyPassword = async ({ plainTextPassword, passwordHash }) => {
	if (!plainTextPassword || !passwordHash) {
		return false;
	}

	return bcrypt.compare(plainTextPassword, passwordHash);
};

module.exports = {
	hashPassword,
	verifyPassword,
};
