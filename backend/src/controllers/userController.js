const userService = require('../services/userService');
const Joi = require('joi');

const updateSchema = Joi.object({
    name: Joi.string().min(2),
    address: Joi.object({
        street: Joi.string(),
        city: Joi.string(),
        state: Joi.string(),
        zip: Joi.string(),
        country: Joi.string(),
    }),
});

const getMe = async (req, res, next) => {
    try {
        const user = await userService.getProfile(req.user.id);
        res.json(user);
    } catch (err) {
        next(err);
    }
};

const updateMe = async (req, res, next) => {
    try {
        const { error } = updateSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const user = await userService.updateProfile(req.user.id, req.body);
        res.json(user);
    } catch (err) {
        next(err);
    }
};

module.exports = { getMe, updateMe };
