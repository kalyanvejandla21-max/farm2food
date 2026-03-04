const express = require('express');
const router = express.Router();
const { getUsers, getStats } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('Admin'));

router.get('/users', getUsers);
router.get('/stats', getStats);

module.exports = router;
