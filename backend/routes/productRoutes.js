const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/authMiddleware');

router
    .route('/')
    .get(getProducts)
    .post(protect, authorize('Farmer'), createProduct);

router
    .route('/:id')
    .get(getProductById)
    .put(protect, authorize('Farmer'), updateProduct)
    .delete(protect, authorize('Farmer', 'Admin'), deleteProduct);

module.exports = router;
