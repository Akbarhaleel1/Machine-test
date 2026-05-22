const productService = require('../services/productService');
const Joi = require('joi');

const createSchema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
    price: Joi.number().min(0).required(),
    discountPrice: Joi.number().min(0).allow(null).optional(),
    stock: Joi.number().min(0).required(),
    category: Joi.string().required(),
    images: Joi.array().items(Joi.string()).optional(),
    isActive: Joi.boolean().optional(),
});

const updateSchema = Joi.object({
    name: Joi.string(),
    description: Joi.string(),
    price: Joi.number().min(0),
    discountPrice: Joi.number().min(0).allow(null),
    stock: Joi.number().min(0),
    category: Joi.string(),
    images: Joi.array().items(Joi.string()),
    isActive: Joi.boolean(),
});

const getProducts = async (req, res, next) => {
    try {
        const result = await productService.getProducts(req.query);
        res.json(result);
    } catch (err) {
        next(err);
    }
};

const getProductBySlug = async (req, res, next) => {
    try {
        const product = await productService.getProductBySlug(req.params.slug);
        res.json(product);
    } catch (err) {
        next(err);
    }
};

const createProduct = async (req, res, next) => {
    try {
        const { error } = createSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const product = await productService.createProduct(req.body);
        res.status(201).json(product);
    } catch (err) {
        next(err);
    }
};

const updateProduct = async (req, res, next) => {
    try {
        const { error } = updateSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const product = await productService.updateProduct(req.params.id, req.body);
        res.json(product);
    } catch (err) {
        next(err);
    }
};

const deleteProduct = async (req, res, next) => {
    try {
        await productService.deleteProduct(req.params.id);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        next(err);
    }
};

module.exports = { getProducts, getProductBySlug, createProduct, updateProduct, deleteProduct };
