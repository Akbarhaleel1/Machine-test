const User = require('../models/User');

const getProfile = async (userId) => {
    const user = await User.findById(userId).select('-password');
    if (!user) {
        const err = new Error('User not found');
        err.statusCode = 404;
        throw err;
    }
    return user;
};

const updateProfile = async (userId, { name, address }) => {
    const user = await User.findByIdAndUpdate(
        userId,
        { name, address },
        { new: true, runValidators: true }
    ).select('-password');
    if (!user) {
        const err = new Error('User not found');
        err.statusCode = 404;
        throw err;
    }
    return user;
};

module.exports = { getProfile, updateProfile };
