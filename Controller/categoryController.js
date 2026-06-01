const categoryService = require('../Services/categoryService');

/**
 * @desc    Get all categories
 * @route   GET /api/categories
 * @access  Public
 */
const getAllCategories = async (req, res) => {
    try {
        const categories = await categoryService.fetchAllCategories();
        res.status(200).json({ success: true, categories });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

/**
 * @desc    Create category
 * @route   POST /api/categories
 * @access  Private (Admin Only - simplified for now)
 */
const createCategory = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).json({ success: false, message: "Category name is required" });

        const newCategory = await categoryService.createCategory({ name });
        res.status(201).json({ success: true, category: newCategory });
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ success: false, message: "Category already exists" });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { getAllCategories, createCategory };