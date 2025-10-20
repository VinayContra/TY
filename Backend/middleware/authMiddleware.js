const jwt = require('jsonwebtoken');
const User = require('../models/student.user');

const verifyUser = async (req, res, next) => {
    try {
        // 1️⃣ Get token from cookies
        // console.log(req.cookies);
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({ message: 'No token found in cookies' });
        }

        // 2️⃣ Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded || !decoded.id) {
            return res.status(401).json({ message: 'Invalid or malformed token' });
        }

        // 3️⃣ Find user in database
        const user = await User.findById(decoded.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found in database' });
        }

        // 4️⃣ Attach user to request object
        req.user = user;
        next();
    } catch (err) {
        console.error('Auth error:', err);
        res.status(401).json({ message: 'Authentication failed' });
    }
};

module.exports = verifyUser;
