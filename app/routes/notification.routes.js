const express = require('express');
const { authenticate } = require('../middleware/auth');
const {
  getNotificationsHandler,
  markNotificationAsReadHandler,
} = require('../controllers/notificationController');

const router = express.Router();

router.get('/', authenticate, getNotificationsHandler);
router.patch('/:notificationId/read', authenticate, markNotificationAsReadHandler);

module.exports = router;