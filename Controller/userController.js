const userService = require('../services/userService');
const User = require('../Model/userModel');

// 1. Create User (Signup)
const createUser = async (req, res) => {
    try {
        const user = await userService.registerUser(req.body);
        res.status(201).json({ message: "User created", user });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 2. Sign In
const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const { token, user } = await userService.loginUser(email, password);
        res.status(200).json({ message: "Welcome", token, user });
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

// 3. Get User By ID (هذه التي كانت ناقصة)
const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: { exclude: ['password'] }
        });
        if (!user) return res.status(404).json({ message: "User not found" });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Update User
const updateUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        
        await user.update(req.body);
        res.status(200).json({ message: "User updated successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 5. Delete User (Soft Delete)
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        user.is_deleted = true;
        await user.save();
        res.status(200).json({ message: "User marked as deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 6. Get All Users
const getUsers = async (req, res) => {
    try {
        const { role } = req.query;
        const filter = { attributes: { exclude: ['password'] } };
        if (role) filter.where = { role };

        const users = await User.findAll(filter);
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { 
    createUser, 
    signIn, 
    getUserById, 
    updateUser, 
    deleteUser, 
    getUsers 
};