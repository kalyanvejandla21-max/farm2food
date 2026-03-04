const express = require('express');
const router = express.Router();
const {
    createOrder,
    getMyOrders,
    getFarmerOrders,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('Consumer'), createOrder);
router.get('/my-orders', protect, authorize('Consumer'), getMyOrders);
router.get('/farmer-orders', protect, authorize('Farmer'), getFarmerOrders);

module.exports = router;
