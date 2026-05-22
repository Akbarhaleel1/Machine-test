const orderService = require('../services/orderService');
const Joi = require('joi');

const createOrderSchema = Joi.object({
    items: Joi.array().items(
        Joi.object({
            productId: Joi.string().required(),
            quantity: Joi.number().integer().min(1).required(),
        })
    ).min(1).required(),
    shippingAddress: Joi.object({
        street: Joi.string().required(),
        city: Joi.string().required(),
        state: Joi.string().required(),
        zip: Joi.string().required(),
        country: Joi.string().required(),
    }).required(),
});

const createOrder = async (req, res, next) => {
    try {
        const { error } = createOrderSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const order = await orderService.createOrder(req.user.id, req.body);
        res.status(201).json(order);
    } catch (err) {
        next(err);
    }
};

const getOrders = async (req, res, next) => {
    try {
        const result = await orderService.getUserOrders(req.user.id, req.query);
        res.json(result);
    } catch (err) {
        next(err);
    }
};

const getOrderById = async (req, res, next) => {
    try {
        const order = await orderService.getOrderById(req.params.id, req.user.id);
        res.json(order);
    } catch (err) {
        next(err);
    }
};

module.exports = { createOrder, getOrders, getOrderById };
