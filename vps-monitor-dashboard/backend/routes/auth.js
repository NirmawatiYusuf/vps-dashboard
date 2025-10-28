const express = require('express');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');

const router = express.Router();
const limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 5 // limit each IP to 5 requests per windowMs
});

// Hardcoded user credentials
const USER_CREDENTIALS = {
    email: 'admin@vps.local',
    password: 'admin123'
};

// Login route
router.post('/login', limiter, (req, res) => {
    const { email, password } = req.body;

    if (email === USER_CREDENTIALS.email && password === USER_CREDENTIALS.password) {
        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.json({ token });
    }

    return res.status(401).json({ message: 'Invalid credentials' });
});

module.exports = router;