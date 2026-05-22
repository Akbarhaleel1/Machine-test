const Product = require('../models/Product');

const slugify = (text) =>
    text.toLowerCase().trim().replace(/[\s]+/g, '-').replace(/[^\w-]/g, '');

const getProducts = async ({ page = 1, limit = 10, search, category, minPrice, maxPrice, inStock, sortBy, order }) => {
    const query = { isActive: true };

    if (search) {
        query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { category: { $regex: search, $options: 'i' } },
        ];
    }
    if (category) query.category = { $regex: category, $options: 'i' };
    if (minPrice !== undefined || maxPrice !== undefined) {
        query.price = {};
        if (minPrice !== undefined) query.price.$gte = Number(minPrice);
        if (maxPrice !== undefined) query.price.$lte = Number(maxPrice);
    }
    if (inStock === 'true') query.stock = { $gt: 0 };

    const sortField = sortBy || 'createdAt';
    const sortOrder = order === 'asc' ? 1 : -1;
    const sort = { [sortField]: sortOrder };

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
        Product.find(query).sort(sort).skip(skip).limit(Number(limit)),
        Product.countDocuments(query),
    ]);

    return { products, total, page: Number(page), pages: Math.ceil(total / Number(limit)) };
};

const getProductBySlug = async (slug) => {
    const product = await Product.findOne({ slug, isActive: true });
    if (!product) {
        const err = new Error('Product not found');
        err.statusCode = 404;
        throw err;
    }
    return product;
};

const createProduct = async (data) => {
    const slug = slugify(data.name) + '-' + Date.now();
    const product = new Product({ ...data, slug });
    await product.save();
    return product;
};

const updateProduct = async (id, data) => {
    if (data.name) data.slug = slugify(data.name) + '-' + Date.now();
    const product = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!product) {
        const err = new Error('Product not found');
        err.statusCode = 404;
        throw err;
    }
    return product;
};

const deleteProduct = async (id) => {
    const product = await Product.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!product) {
        const err = new Error('Product not found');
        err.statusCode = 404;
        throw err;
    }
    return product;
};

module.exports = { getProducts, getProductBySlug, createProduct, updateProduct, deleteProduct };
