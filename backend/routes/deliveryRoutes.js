const express = require('express');
const router = express.Router();
const {
    getAssignedDeliveries,
    updateDeliveryStatus,
} = require('../controllers/deliveryController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/assigned', protect, authorize('Transport'), getAssignedDeliveries);
router.put('/update-status/:id', protect, authorize('Transport'), updateDeliveryStatus);

module.exports = router;
