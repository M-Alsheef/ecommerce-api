// middleware/userValidator.js

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const validateSignup = (req, res, next) => {
    const { name, email, password, role } = req.body;

    // 1. التأكد من وجود الحقول
    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: "All fields are required (Name, Email, Password, Role)" });
    }

    // 2. فحص صيغة الإيميل
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "the email format is invalid" });
    }

    // 3. فحص قوة كلمة المرور
    if (!passwordRegex.test(password)) {
        return res.status(400).json({ 
            message: "the password is too weak! it must contain at least 8 characters, one uppercase letter, and one digit" 
        });
    }

    next();
};

const validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "email and password are required" });
    }

    next();
};

module.exports = {
    validateSignup,
    validateLogin
};