const express = require('express');
const router = express.Router();
const path = require('path');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Delivery = require('../models/Delivery');

// @desc    Serve dashboard HTML page
// @route   GET /
// @access  Public
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'dashboard.html'));
});

// @desc    Get all dashboard data (aggregated)
// @route   GET /api/dashboard/data
// @access  Public (dashboard internal use)
router.get('/api/dashboard/data', async (req, res, next) => {
    try {
        // --- Users ---
        const totalUsers = await User.countDocuments();
        const farmers = await User.countDocuments({ role: 'Farmer' });
        const consumers = await User.countDocuments({ role: 'Consumer' });
        const transport = await User.countDocuments({ role: 'Transport' });
        const admins = await User.countDocuments({ role: 'Admin' });
        const recentUsers = await User.find({}).sort({ createdAt: -1 }).limit(10).select('-password');

        // --- Products ---
        const totalProducts = await Product.countDocuments();
        const productsByCategory = await Product.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        const productsByBadge = await Product.aggregate([
            { $group: { _id: '$qualityBadge', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        const recentProducts = await Product.find({})
            .sort({ createdAt: -1 })
            .limit(10)
            .populate('farmer', 'name email');

        // --- Orders ---
        const totalOrders = await Order.countDocuments();
        const ordersByStatus = await Order.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        const totalRevenueResult = await Order.aggregate([
            { $match: { status: 'Delivered' } },
            { $group: { _id: null, total: { $sum: '$totalPrice' } } }
        ]);
        const totalRevenue = totalRevenueResult.length > 0 ? totalRevenueResult[0].total : 0;
        const recentOrders = await Order.find({})
            .sort({ createdAt: -1 })
            .limit(10)
            .populate('consumer', 'name email')
            .populate('products.product', 'name price');

        // --- Deliveries ---
        const totalDeliveries = await Delivery.countDocuments();
        const deliveriesByStatus = await Delivery.aggregate([
            { $group: { _id: '$deliveryStatus', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        const recentDeliveries = await Delivery.find({})
            .sort({ createdAt: -1 })
            .limit(10)
            .populate('transportProvider', 'name email')
            .populate('order');

        res.json({
            success: true,
            timestamp: new Date().toISOString(),
            data: {
                users: {
                    total: totalUsers,
                    byRole: { farmers, consumers, transport, admins },
                    recent: recentUsers,
                },
                products: {
                    total: totalProducts,
                    byCategory: productsByCategory,
                    byBadge: productsByBadge,
                    recent: recentProducts,
                },
                orders: {
                    total: totalOrders,
                    byStatus: ordersByStatus,
                    revenue: totalRevenue,
                    recent: recentOrders,
                },
                deliveries: {
                    total: totalDeliveries,
                    byStatus: deliveriesByStatus,
                    recent: recentDeliveries,
                },
            },
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
