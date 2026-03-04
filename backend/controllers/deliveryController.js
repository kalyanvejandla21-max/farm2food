const Delivery = require('../models/Delivery');
const Order = require('../models/Order');

// @desc    Get assigned deliveries for a transport provider
// @route   GET /api/delivery/assigned
// @access  Private/Transport
const getAssignedDeliveries = async (req, res, next) => {
    try {
        const deliveries = await Delivery.find({ transportProvider: req.user._id })
            .populate({
                path: 'order',
                populate: [
                    { path: 'consumer', select: 'name location' },
                    { path: 'products.product', select: 'name' }
                ]
            });

        res.json({ success: true, count: deliveries.length, data: deliveries });
    } catch (error) {
        next(error);
    }
};

// @desc    Update delivery status
// @route   PUT /api/delivery/update-status/:id
// @access  Private/Transport
const updateDeliveryStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        // In a real application we would check if the delivery belongs to the logged in transport provider
        let delivery = await Delivery.findById(req.params.id);

        if (!delivery) {
            res.status(404);
            throw new Error('Delivery not found');
        }

        if (delivery.transportProvider.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to update this delivery');
        }

        delivery.deliveryStatus = status;
        await delivery.save();

        // Optionally update the associated order status if delivery is 'Delivered'
        if (status === 'Delivered') {
            const order = await Order.findById(delivery.order);
            if (order) {
                order.status = 'Delivered';
                await order.save();
            }
        }

        res.json({ success: true, data: delivery });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAssignedDeliveries,
    updateDeliveryStatus,
};
