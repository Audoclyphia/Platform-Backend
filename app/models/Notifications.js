const {query} = require("../config/database");

const NOTIFICATIONS_COLUMNS = "id, user_id, created_at, is_read, type, data";

const PREFIXED_NOTIFICATIONS_COLUMNS = "n.id, n.user_id, n.created_at, n.is_read, n.type, n.data";

const createNotification = async ({
    userId,
    type,
    data,
}, queryFn = query) => queryFn(`INSERT INTO notifications (user_id, type, data) VALUES ($1, $2, $3) RETURNING ${NOTIFICATIONS_COLUMNS}`, [userId, type, data]);

const getNotificationsForUser = async (userId) => {
    const result = await query(
        `SELECT ${PREFIXED_NOTIFICATIONS_COLUMNS}
         FROM notifications n
         WHERE n.user_id = $1
         ORDER BY n.created_at DESC`,
        [userId]
    );
    return result.rows;
};

const markNotificationAsRead = async (notificationId, userId) => {
    const result = await query(
        `UPDATE notifications
         SET is_read = true
         WHERE id = $1 AND user_id = $2
         RETURNING ${NOTIFICATIONS_COLUMNS}`,
        [notificationId, userId]
    );
    return result.rows[0] || null;
};

module.exports = {
    createNotification,
    getNotificationsForUser,
    markNotificationAsRead,
};