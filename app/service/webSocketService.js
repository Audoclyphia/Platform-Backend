const WebSocket = require("ws");
const logger = require("../utils/logger");
const { verifyAccessToken } = require("../utils/jwt");
const { findGitHubInstallationByIdForUser } = require("../models/GitHubInstallation");

/** @type {import('ws').Server | null} */
let wss = null;

/** @type {Map<string, Set<import('ws')>>} */
const installationSubscribers = new Map();

/**
 * @param {import('http').Server} server
 */
function initialize(server) {
	wss = new WebSocket.Server({ server, path: "/ws/notifications" });

	wss.on("connection", (ws) => {
		ws.isAlive = true;
		ws.on("pong", () => {
			ws.isAlive = true;
		});

		ws.on("message", async (raw) => {
			try {
				const msg = JSON.parse(raw.toString());
				if (msg.action !== "subscribe") {
					return;
				}

				const token = msg.token;
				const installationId =
					msg.installationId != null ? String(msg.installationId) : null;

				if (!token || !installationId) {
					ws.send(
						JSON.stringify({
							event: "error",
							data: { message: "token and installationId required" },
						})
					);
					return;
				}

				let payload;
				try {
					payload = verifyAccessToken(token);
				} catch {
					ws.send(
						JSON.stringify({
							event: "error",
							data: { message: "Invalid or expired token" },
						})
					);
					return;
				}

				const userId = payload.sub;
				const parsedInstallationId = Number.parseInt(installationId, 10);
				if (!Number.isFinite(parsedInstallationId)) {
					ws.send(
						JSON.stringify({
							event: "error",
							data: { message: "Invalid installationId" },
						})
					);
					return;
				}

				const installation = await findGitHubInstallationByIdForUser({
					installationId: parsedInstallationId,
					userId,
				});

				if (!installation) {
					ws.send(
						JSON.stringify({
							event: "error",
							data: { message: "Forbidden" },
						})
					);
					return;
				}

				if (!ws.subscriptionIds) {
					ws.subscriptionIds = new Set();
				}
				ws.subscriptionIds.add(installationId);
				if (!installationSubscribers.has(installationId)) {
					installationSubscribers.set(installationId, new Set());
				}
				installationSubscribers.get(installationId).add(ws);
				ws.send(
					JSON.stringify({
						event: "subscribed",
						data: { installationId },
					})
				);
			} catch (err) {
				logger.warn({ err }, "WebSocket subscribe failed");
				ws.send(
					JSON.stringify({
						event: "error",
						data: { message: "Invalid message" },
					})
				);
			}
		});

		ws.on("close", () => {
			if (ws.subscriptionIds && ws.subscriptionIds.size > 0) {
				for (const iid of ws.subscriptionIds) {
					const set = installationSubscribers.get(iid);
					if (set) {
						set.delete(ws);
						if (set.size === 0) {
							installationSubscribers.delete(iid);
						}
					}
				}
				ws.subscriptionIds.clear();
			}
		});
	});

	const interval = setInterval(() => {
		if (!wss) {
			return;
		}
		wss.clients.forEach((ws) => {
			if (ws.isAlive === false) {
				return ws.terminate();
			}
			ws.isAlive = false;
			ws.ping();
		});
	}, 30_000);
	if (typeof interval.unref === "function") {
		interval.unref();
	}

	logger.info("WebSocket notification server listening on /ws/notifications");
}

/**
 * @param {string|number} installationId
 * @param {string} event
 * @param {object} data
 */
function broadcastToInstallation(installationId, event, data) {
	const key = String(installationId);
	const set = installationSubscribers.get(key);
	if (!set || set.size === 0) {
		return;
	}
	const payload = JSON.stringify({ event, data });
	for (const ws of set) {
		if (ws.readyState === WebSocket.OPEN) {
			ws.send(payload);
		}
	}
}

function getConnectedClients() {
	if (!wss) {
		return 0;
	}
	return wss.clients.size;
}

module.exports = {
	initialize,
	broadcastToInstallation,
	getConnectedClients,
};
