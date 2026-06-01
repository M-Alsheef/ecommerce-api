const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../Model/userModel');

// 1. Register User (Clean Version)
const registerUser = async (userData) => {
    const { email } = userData;
    
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) throw new Error("Email already exists");

    // We don't hash here anymore! 
    // The User Model Hook (beforeCreate) will handle it automatically.
    return await User.create(userData); 
};

// 2. Login User
const loginUser = async (email, password) => {
    const user = await User.findOne({ where: { email } });
    
    // bcrypt.compare will compare the plain password with the hashed one in DB
    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
        { id: user.id, role: user.role }, 
        process.env.JWT_SECRET, 
        { expiresIn: '1d' }
    );

    return { token, user };
};

module.exports = { registerUser, loginUser };