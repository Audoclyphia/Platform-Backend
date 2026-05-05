const express = require("express");
const {
	githubSignup,
	githubLogin,
	googleSignup,
	googleLogin,
	googleTokenLogin,
	githubTokenLogin,
} = require("../controllers/oauthController");
const validateRequest = require("../middleware/validateRequest");
const { createRateLimiter } = require("../middleware/rateLimiter");
const { validateOAuthCodePayload, validateOAuthTokenPayload } = require("../utils/validators");

const router = express.Router();

const oauthRateLimiter = createRateLimiter({
	windowMs: 15 * 60 * 1000,
	max: 40,
	message: "Too many auth attempts. Please try again later.",
});

router.post("/github/signup", oauthRateLimiter, validateRequest(validateOAuthCodePayload), githubSignup);
router.post("/github/login", oauthRateLimiter, validateRequest(validateOAuthCodePayload), githubLogin);
router.post("/google/signup", oauthRateLimiter, validateRequest(validateOAuthCodePayload), googleSignup);
router.post("/google/login", oauthRateLimiter, validateRequest(validateOAuthCodePayload), googleLogin);
router.post("/google/token", oauthRateLimiter, validateRequest(validateOAuthTokenPayload), googleTokenLogin);
router.post("/github/token", oauthRateLimiter, validateRequest(validateOAuthTokenPayload), githubTokenLogin);

module.exports = router;
