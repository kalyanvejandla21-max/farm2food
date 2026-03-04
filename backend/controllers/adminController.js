const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res, next) => {
    try {
        const users = await User.find({});
        res.json({ success: true, count: users.length, data: users });
    } catch (error) {
        next(error);
    }
};

// @desc    Get platform statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getStats = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments();
        const farmers = await User.countDocuments({ role: 'Farmer' });
        const consumers = await User.countDocuments({ role: 'Consumer' });
        const transport = await User.countDocuments({ role: 'Transport' });

        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();

        const totalRevenueResult = await Order.aggregate([
            { $match: { status: 'Delivered' } },
            { $group: { _id: null, total: { $sum: '$totalPrice' } } }
        ]);

        const totalRevenue = totalRevenueResult.length > 0 ? totalRevenueResult[0].total : 0;

        res.json({
            success: true,
            data: {
                users: { total: totalUsers, farmers, consumers, transport },
                products: totalProducts,
                orders: totalOrders,
                revenue: totalRevenue
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUsers,
    getStats,
};
