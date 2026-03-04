const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        farmer: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
        },
        name: {
            type: String,
            required: [true, 'Please add a product name'],
            trim: true,
        },
        price: {
            type: Number,
            required: [true, 'Please add a price'],
        },
        unit: {
            type: String,
            required: [true, 'Please add a unit (e.g., kg, dozen, liter)'],
        },
        category: {
            type: String,
            required: [true, 'Please specify a category'],
            enum: ['Vegetables', 'Fruits', 'Dairy', 'Grains', 'Others'],
        },
        stock: {
            type: Number,
            required: [true, 'Please add product stock quantity'],
        },
        harvestDate: {
            type: Date,
            required: [true, 'Please add a harvest date'],
        },
        qualityBadge: {
            type: String,
            enum: ['Organic', 'Standard', 'Premium'],
            default: 'Standard',
        },
        deliveryEstimate: {
            type: String,
            required: [true, 'Please add an estimated delivery time (e.g., 2-3 Days)'],
        },
        image: {
            type: String,
            default: '',
        },
        location: {
            type: String,
            default: 'India',
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Product', productSchema);
