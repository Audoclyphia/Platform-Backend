const crypto = require("crypto");
const {
	INTERNAL_SERVICE_TOKEN,
	INTERNAL_SERVICE_REQUIRE_SIGNATURE,
	INTERNAL_SERVICE_SIGNATURE_TTL_MS,
} = require("../config/constants");
const { errorResponse } = require("../utils/responseFormatter");

const safeCompare = (left, right) => {
	const leftBuffer = Buffer.from(left || "", "utf8");
	const rightBuffer = Buffer.from(right || "", "utf8");

	if (leftBuffer.length !== rightBuffer.length) {
		return false;
	}

	return crypto.timingSafeEqual(leftBuffer, rightBuffer);
};

const getTokenFromRequest = (req) => {
	const headerToken = req.headers["x-internal-service-token"] || req.headers["x-internal-token"];
	if (headerToken && typeof headerToken === "string") {
		return headerToken;
	}

	const authHeader = req.headers.authorization;
	if (!authHeader || typeof authHeader !== "string") {
		return null;
	}

	const [scheme, token] = authHeader.split(" ");
	if (scheme && scheme.toLowerCase() === "bearer" && token) {
		return token;
	}

	return null;
};

const normalizeTimestampMs = (rawTimestamp) => {
	const parsed = Number(rawTimestamp);
	if (!Number.isFinite(parsed)) {
		return null;
	}

	if (parsed < 10 ** 12) {
		return Math.floor(parsed * 1000);
	}

	return Math.floor(parsed);
};

const computeRequestSignature = ({ token, timestamp, method, path }) => {
	const message = `${timestamp}.${method}.${path}`;
	return crypto.createHmac("sha256", token).update(message, "utf8").digest("hex");
};

const isValidInternalSignature = (req, token) => {
	const timestampHeader = req.headers["x-internal-timestamp"];
	const signatureHeader = req.headers["x-internal-signature"];

	if (typeof timestampHeader !== "string" || typeof signatureHeader !== "string") {
		return false;
	}

	const timestampMs = normalizeTimestampMs(timestampHeader);
	if (!timestampMs) {
		return false;
	}

	if (Math.abs(Date.now() - timestampMs) > INTERNAL_SERVICE_SIGNATURE_TTL_MS) {
		return false;
	}

	const computedSignature = computeRequestSignature({
		token,
		timestamp: timestampHeader,
		method: req.method.toUpperCase(),
		path: req.originalUrl,
	});

	return safeCompare(signatureHeader, computedSignature);
};

const requireInternalService = (req, res, next) => {
	if (!INTERNAL_SERVICE_TOKEN) {
		return errorResponse(res, "Internal service authentication is not configured", 503);
	}

	const requestToken = getTokenFromRequest(req);
	if (!requestToken || !safeCompare(requestToken, INTERNAL_SERVICE_TOKEN)) {
		return errorResponse(res, "Unauthorized internal request", 401);
	}

	const hasSignatureHeaders =
		typeof req.headers["x-internal-timestamp"] === "string" ||
		typeof req.headers["x-internal-signature"] === "string";

	if (INTERNAL_SERVICE_REQUIRE_SIGNATURE || hasSignatureHeaders) {
		const isSignatureValid = isValidInternalSignature(req, INTERNAL_SERVICE_TOKEN);
		if (!isSignatureValid) {
			return errorResponse(res, "Invalid internal request signature", 401);
		}
	}

	return next();
};

module.exports = {
	requireInternalService,
};
