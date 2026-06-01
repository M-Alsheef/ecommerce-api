const Vendor = require('../Model/vendorModel');
const User = require('../Model/userModel');

const registerVendor = async (userId, vendorData) => {
    // 1. Ensure the user exists
    const user = await User.findByPk(userId);
    if (!user) throw new Error("USER_NOT_FOUND");

    // 2.sure no existing vendor for this user
    const existingVendor = await Vendor.findOne({ where: { user_id: userId } });
    if (existingVendor) throw new Error("VENDOR_ALREADY_EXISTS");

    // 3. build the vendor data with user_id
    return await Vendor.create({
        user_id: userId,
        ...vendorData
    });
};

const fetchAllVendors = async () => {
    return await Vendor.findAll({
        include: [{ model: User, attributes: ['name', 'email'] }]
    });
};

const fetchVendorById = async (id) => {
    const vendor = await Vendor.findByPk(id, {
        include: [{ model: User, attributes: ['name', 'email'] }]
    });
    if (!vendor) throw new Error("NOT_FOUND");
    return vendor;
};

module.exports = { registerVendor, fetchAllVendors, fetchVendorById };