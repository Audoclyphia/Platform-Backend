const asyncHandler = require("../utils/asyncHandler");
const { successResponse } = require("../utils/responseFormatter");
const { getProjectInvitationDetails, acceptProjectInvitation } = require("../service/projectService");

const verifyInvitationHandler = asyncHandler(async (req, res) => {
    const details = await getProjectInvitationDetails(req.params.token);
    return successResponse(res, details, "Invitation details fetched successfully");
});

const acceptInvitationHandler = asyncHandler(async (req, res) => {
    const member = await acceptProjectInvitation({
        token: req.params.token,
        userId: req.user.sub,
    });
    return successResponse(res, member, "Invitation accepted successfully", 200);
});

module.exports = {
    verifyInvitationHandler,
    acceptInvitationHandler,
};
