const express = require("express");
const { signup, signin, me } = require("../controllers/authController");
const { authenticate } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const { createRateLimiter } = require("../middleware/rateLimiter");
const { validateSignupPayload, validateSigninPayload } = require("../utils/validators");

const router = express.Router();

const authRateLimiter = createRateLimiter({
	windowMs: 15 * 60 * 1000,
	max: 40,
	message: "Too many auth attempts. Please try again later.",
});

router.post("/signup", authRateLimiter, validateRequest(validateSignupPayload), signup);
router.post("/login", authRateLimiter, validateRequest(validateSigninPayload), signin);
router.post("/signin", authRateLimiter, validateRequest(validateSigninPayload), signin);

router.get("/me", authenticate, me);

module.exports = router;
