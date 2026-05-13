const express = require("express");
const { requireInternalService } = require("../middleware/internalAuth");
const {
	postLanguageValidationNotification,
} = require("../controllers/internalNotificationController");

const router = express.Router();

router.post(
	"/notifications/language-validation",
	requireInternalService,
	postLanguageValidationNotification
);

module.exports = router;
