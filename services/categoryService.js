const Category = require('../Model/categoryModel');

class CategoryService {
    /**
     * Create a new category
     */
    async createCategory(categoryData) {
        return await Category.create(categoryData);
    }

    /**
     * Fetch all categories
     */
    async fetchAllCategories() {
        return await Category.findAll({
            order: [['name', 'ASC']] 
        });
    }

    /**
     * Find category by ID (to verify it exists)
     */
    async findCategoryById(id) {
        return await Category.findByPk(id);
    }
}

module.exports = new CategoryService();