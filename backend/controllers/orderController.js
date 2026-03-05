const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private/Consumer
const createOrder = async (req, res, next) => {
    try {
        const { products, totalPrice, shippingAddress, phoneNumber, uniqueCode } = req.body;

        if (products && products.length === 0) {
            res.status(400);
            throw new Error('No order items');
        }

        const order = new Order({
            consumer: req.user._id,
            products,
            totalPrice,
            shippingAddress,
            phoneNumber,
            uniqueCode
        });

        const createdOrder = await order.save();
        res.status(201).json({ success: true, data: createdOrder });
    } catch (error) {
        next(error);
    }
};

// @desc    Get logged in user orders (Consumer)
// @route   GET /api/orders/my-orders
// @access  Private/Consumer
const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ consumer: req.user._id }).populate('products.product', 'name price');
        res.json({ success: true, count: orders.length, data: orders });
    } catch (error) {
        next(error);
    }
};

// @desc    Get orders for a farmer
// @route   GET /api/orders/farmer-orders
// @access  Private/Farmer
const getFarmerOrders = async (req, res, next) => {
    try {
        // Note: In a real app, this query would be more complex to match orders that contain products belonging to this farmer.
        // For simplicity, assuming Order products have a way to populate farmer or we filter them.
        const orders = await Order.find()
            .populate({
                path: 'products.product',
                match: { farmer: req.user._id },
                select: 'name price farmer',
            });

        // Filter out orders that have no matching products for this farmer
        const farmerOrders = orders.filter(
            (order) => order.products.some((i) => i.product !== null)
        );

        res.json({ success: true, count: farmerOrders.length, data: farmerOrders });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createOrder,
    getMyOrders,
    getFarmerOrders,
};
