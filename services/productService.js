const Product = require('../Model/productModel');

/**
 * ProductService - Handles all database logic for products
 * All methods are inside the class scope.
 */
class ProductService {
    
    /**
     * Fetch all products with pagination logic
     */
    async fetchAllProducts(page, limit) {
        const offset = (page - 1) * limit;
        
        return await Product.findAndCountAll({
            limit: limit,
            offset: offset,
            order: [['created_at', 'DESC']]
        });
    }

    /**
     * Business logic for creating a product
     */
    async createNewProduct(productData) {
        return await Product.create(productData);
    }

    /**
     * Update product details
     * Ensures the vendor only updates their own products
     */
    async updateProduct(productId, vendorId, updateData) {
        const product = await Product.findOne({ 
            where: { id: productId, vendor_id: vendorId } 
        });
        
        if (!product) return null;

        return await product.update(updateData);
    }

    /**
     * Delete a product
     * Ensures the vendor owns the product before deleting
     */
    async deleteProduct(productId, vendorId) {
        const deletedRows = await Product.destroy({
            where: { id: productId, vendor_id: vendorId }
        });
        
        return deletedRows > 0;
    }
}

// Export a single instance of the service
module.exports = new ProductService();