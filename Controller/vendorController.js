const vendorService = require('../services/vendorService');

const createVendor = async (req, res) => {
    try {
        const newVendor = await vendorService.registerVendor(req.user.id, req.body);
        res.status(201).json({ message: "Store created successfully!", vendor: newVendor });
    } catch (error) {
       // Handle errors based on the error message from the service
        if (error.message === "USER_NOT_FOUND") return res.status(404).json({ message: "User not found" });
        if (error.message === "VENDOR_ALREADY_EXISTS") return res.status(400).json({ message: "You already have a store" });
        
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const getAllVendors = async (req, res) => {
    try {
        const vendors = await vendorService.fetchAllVendors();
        res.status(200).json(vendors);
    } catch (error) {
        res.status(500).json({ message: "Error fetching vendors", error: error.message });
    }
};

const getVendorById = async (req, res) => {
    try {
        const vendor = await vendorService.fetchVendorById(req.params.id);
        res.status(200).json(vendor);
    } catch (error) {
        if (error.message === "NOT_FOUND") return res.status(404).json({ message: "Vendor not found" });
        res.status(500).json({ message: "Error", error: error.message });
    }
};

module.exports = { createVendor, getAllVendors, getVendorById };