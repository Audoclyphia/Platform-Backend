const express = require("express");
const oauthRoutes = require("./oauth.routes");
const authRoutes = require("./auth.routes");

const router = express.Router();

router.get("/health", (req, res) => {
	return res.status(200).json({
		success: true,
		message: "Server is healthy",
	});
});

router.use("/oauth", oauthRoutes);
router.use("/auth", authRoutes);

module.exports = router;
