const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
    try {
        const filter = {};
        if (req.query.category && req.query.category !== 'All') {
            filter.category = req.query.category;
        }
        const products = await Product.find(filter).populate('farmer', 'name location verified');
        res.json({ success: true, count: products.length, data: products });
    } catch (error) {
        next(error);
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id).populate('farmer', 'name location verified');
        if (product) {
            res.json({ success: true, data: product });
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Farmer
const createProduct = async (req, res, next) => {
    try {
        const { name, price, unit, category, stock, harvestDate, qualityBadge, deliveryEstimate, image, location } = req.body;

        const product = new Product({
            name,
            price,
            unit,
            category,
            stock,
            harvestDate,
            qualityBadge,
            deliveryEstimate,
            image: image || '',
            location: location || '',
            farmer: req.user._id,
        });

        const createdProduct = await product.save();
        res.status(201).json({ success: true, data: createdProduct });
    } catch (error) {
        next(error);
    }
};


// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Farmer
const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            // Check if user is the product farmer
            if (product.farmer.toString() !== req.user._id.toString()) {
                res.status(401);
                throw new Error('User not authorized to update this product');
            }

            const updatedProduct = await Product.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );

            res.json({ success: true, data: updatedProduct });
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Farmer or Admin
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            // Check if user is the product farmer or admin
            if (product.farmer.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
                res.status(401);
                throw new Error('User not authorized to delete this product');
            }

            await Product.findByIdAndDelete(req.params.id);
            res.json({ success: true, message: 'Product removed' });
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
