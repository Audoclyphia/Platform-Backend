const express = require("express");
const { authenticate } = require("../middleware/auth");
const {
    verifyInvitationHandler,
    acceptInvitationHandler,
} = require("../controllers/invitationController");

const router = express.Router();

router.get("/:token", verifyInvitationHandler);
router.post("/:token/accept", authenticate, acceptInvitationHandler);

module.exports = router;
