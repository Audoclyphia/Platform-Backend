const express = require("express");
const {
	signup,
	signin,
	me,
	refresh,
	logout,
	updateMe,
} = require("../controllers/authController");
const { authenticate } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const { createRateLimiter } = require("../middleware/rateLimiter");
const {
	validateSignupPayload,
	validateSigninPayload,
	validateRefreshPayload,
	validateProfileUpdatePayload,
} = require("../utils/validators");

const router = express.Router();

const authRateLimiter = createRateLimiter({
	windowMs: 15 * 60 * 1000,
	max: 40,
	message: "Too many auth attempts. Please try again later.",
});

router.post("/signup", authRateLimiter, validateRequest(validateSignupPayload), signup);
router.post("/register", authRateLimiter, validateRequest(validateSignupPayload), signup);
router.post("/login", authRateLimiter, validateRequest(validateSigninPayload), signin);
router.post("/signin", authRateLimiter, validateRequest(validateSigninPayload), signin);
router.post("/refresh", authRateLimiter, validateRequest(validateRefreshPayload), refresh);
router.post("/logout", authRateLimiter, validateRequest(validateRefreshPayload), logout);

router.get("/me", authenticate, me);
router.patch("/me", authenticate, validateRequest(validateProfileUpdatePayload), updateMe);

module.exports = router;
