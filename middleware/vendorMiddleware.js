/**
 * @desc    Validate vendor registration data
 */
const validateVendorData = (req, res, next) => {
    const { store_name, phone } = req.body;

    if (!store_name || store_name.trim().length < 3) {
        return res.status(400).json({ 
            message: "Invalid store name. It must be at least 3 characters long." 
        });
    }

    // Basic phone validation (optional)
    if (phone && phone.length < 7) {
        return res.status(400).json({ 
            message: "Invalid phone number format." 
        });
    }

    next(); // Move to the next function (Controller)
};

module.exports = { validateVendorData };