const asyncHandler = require("express-async-handler");
const { successResponse } = require("../utils/responseFormatter");
const { getNotificationsForUser, markNotificationAsRead } = require("../models/Notifications");

// DB returns snake_case columns — normalize to camelCase for the frontend
function normalizeNotification(row) {
    return {
        id: row.id,
        userId: row.user_id,
        type: row.type,
        data: row.data,
        isRead: row.is_read,
        createdAt: row.created_at,
    };
}

const getNotificationsHandler = asyncHandler(async (req, res) => {
    const rows = await getNotificationsForUser(req.user.sub);
    return successResponse(res, rows.map(normalizeNotification), "Notifications fetched successfully");
});

const markNotificationAsReadHandler = asyncHandler(async (req, res) => {
    const row = await markNotificationAsRead(req.params.notificationId, req.user.sub);
    if (!row) {
        res.status(404);
        throw new Error("Notification not found");
    }
    return successResponse(res, normalizeNotification(row), "Notification marked as read successfully");
});

module.exports = {
    getNotificationsHandler,
    markNotificationAsReadHandler,
};