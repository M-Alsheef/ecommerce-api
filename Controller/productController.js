const productService = require('../Services/productService');

/**
 * @desc    Get all products with Pagination
 * @route   GET /api/products
 * @access  Public
 */
const getAllProducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;

        const { count, rows } = await productService.fetchAllProducts(page, limit);
        const totalPages = Math.ceil(count / limit);

        res.status(200).json({
            success: true,
            pagination: { totalItems: count, totalPages, currentPage: page, itemsPerPage: limit },
            products: rows
        });
    } catch (error) {
        console.error("Controller Error [getAllProducts]:", error.message);
        res.status(500).json({ success: false, message: "Error fetching products", error: error.message });
    }
};

/**
 * @desc    Create a new product
 * @route   POST /api/products
 * @access  Private (Vendor only)
 */
const createProduct = async (req, res) => {
    try {
        const { category_id, name, description, price, stock } = req.body;
        const vendor_id = req.user.id;

        if (!category_id || !name || !price) {
            return res.status(400).json({ success: false, message: "Please provide all required fields" });
        }

        const newProduct = await productService.createNewProduct({
            vendor_id, category_id, name, description, price, stock
        });

        res.status(201).json({ success: true, message: "Product created successfully!", product: newProduct });
    } catch (error) {
        console.error("Controller Error [createProduct]:", error.message);
        res.status(500).json({ success: false, message: "Server Error during product creation", error: error.message });
    }
};

/**
 * @desc    Update product
 * @route   PUT /api/products/:id
 * @access  Private (Owner Only)
 */
const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await productService.updateProduct(req.params.id, req.user.id, req.body);

        if (!updatedProduct) {
            return res.status(404).json({ success: false, message: "Product not found or unauthorized" });
        }

        res.status(200).json({ success: true, message: "Product updated", product: updatedProduct });
    } catch (error) {
        console.error("Controller Error [updateProduct]:", error.message); // Added console.error
        res.status(500).json({ success: false, message: error.message });
    }
};

/**
 * @desc    Delete product
 * @route   DELETE /api/products/:id
 * @access  Private (Owner Only)
 */
const deleteProduct = async (req, res) => {
    try {
        const isDeleted = await productService.deleteProduct(req.params.id, req.user.id);

        if (!isDeleted) {
            return res.status(404).json({ success: false, message: "Product not found or unauthorized" });
        }

        res.status(200).json({ success: true, message: "Product deleted successfully" });
    } catch (error) {
        console.error("Controller Error [deleteProduct]:", error.message); // Added console.error
        res.status(500).json({ success: false, message: error.message });
    }
};

// Unified Export - Clean & Professional
module.exports = {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct
};