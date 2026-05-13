const logger = require("../utils/logger");
const webSocketService = require("../service/webSocketService");

async function postLanguageValidationNotification(req, res) {
	const body = req.body;
	if (!body || body.type !== "language_validation") {
		return res.status(400).json({
			success: false,
			message: "Invalid payload",
		});
	}

	const installationId = body.installationId || body.installation_id;
	if (!installationId) {
		return res.status(400).json({
			success: false,
			message: "installationId or installation_id required",
		});
	}

	try {
		webSocketService.broadcastToInstallation(installationId, "language_validation", body);
		logger.info(
			{ installationId, clients: webSocketService.getConnectedClients() },
			"Broadcast language validation notification"
		);
		return res.status(202).json({ success: true });
	} catch (err) {
		logger.error({ err, installationId }, "Failed to broadcast notification");
		return res.status(500).json({ success: false, message: "Broadcast failed" });
	}
}

module.exports = {
	postLanguageValidationNotification,
};
