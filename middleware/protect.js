const jwt = require('jsonwebtoken');

/**
 * Authentication Middleware
 * Verifies the JWT token and attaches the user payload to the request object.
 */
const protect = async (req, res, next) => {
    let token;

    // 1. Check if the Authorization header exists and starts with 'Bearer'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 2. Extract the token from the header
            token = req.headers.authorization.split(' ')[1];

            // 3. Verify the token using the secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4. Attach the decoded user data (id, role, etc.) to the request object
            req.user = decoded;

            // 5. Move to the next middleware or controller
            return next();
        } catch (error) {
            console.error("Token Verification Error:", error.message);
            return res.status(401).json({
                success: false,
                message: "Not authorized, token failed"
            });
        }
    }

    // 6. If no token is provided
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Not authorized, no token provided"
        });
    }
};

/**
 * Role-based Authorization Middleware (Optional but recommended)
 * Ensures only users with specific roles (e.g., 'vendor') can access the route.
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Role [${req.user.role}] is not authorized to access this route`
            });
        }
        next();
    };
};

module.exports = { protect, authorize };