const User = require('../models/User');
const jwt = require('jsonwebtoken');

const registerUser = async ({ name, email, password }) => {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        const err = new Error('Email already registered');
        err.statusCode = 409;
        throw err;
    }
    const user = new User({ name, email, password });
    await user.save();
    const token = generateToken(user);
    return { user, token };
};

const loginUser = async ({ email, password }) => {
    const user = await User.findOne({ email });
    if (!user) {
        const err = new Error('Invalid credentials');
        err.statusCode = 401;
        throw err;
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        const err = new Error('Invalid credentials');
        err.statusCode = 401;
        throw err;
    }
    const token = generateToken(user);
    return { user, token };
};

const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
};

module.exports = { registerUser, loginUser, generateToken };
