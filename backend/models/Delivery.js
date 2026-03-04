const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema(
    {
        transportProvider: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
        },
        order: {
            type: mongoose.Schema.ObjectId,
            ref: 'Order',
            required: true,
            unique: true, // One delivery per order
        },
        deliveryStatus: {
            type: String,
            enum: ['Assigned', 'Picked Up', 'In Transit', 'Delivered', 'Failed'],
            default: 'Assigned',
        },
        estimatedDeliveryDate: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Delivery', deliverySchema);
