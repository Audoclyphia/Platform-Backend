const express = require("express");
const oauthRoutes = require("./oauth.routes");
const authRoutes = require("./auth.routes");
const projectRoutes = require("./project.routes");
const repositoryRoutes = require("./repository.routes");
const githubRoutes = require("./github.routes");
const internalRoutes = require("./internal.routes");
const invitationRoutes = require("./invitation.routes");
const notificationRoutes = require("./notification.routes");

const router = express.Router();

router.get("/health", (req, res) => {
	return res.status(200).json({
		success: true,
		message: "Server is healthy",
	});
});

router.use("/oauth", oauthRoutes);
router.use("/auth", authRoutes);
router.use("/projects", projectRoutes);
router.use("/repositories", repositoryRoutes);
router.use("/github", githubRoutes);
router.use("/internal", internalRoutes);
router.use("/invitations", invitationRoutes);
router.use("/notifications", notificationRoutes);

module.exports = router;
