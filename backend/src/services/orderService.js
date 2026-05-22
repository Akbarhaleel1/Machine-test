const Order = require('../models/Order');
const Product = require('../models/Product');
const generateOrderNumber = require('../utils/generateOrderNumber');

const TAX_RATE = 0.08;
const SHIPPING_COST = 5.99;

const createOrder = async (userId, { items, shippingAddress }) => {
    const orderItems = [];
    let subtotal = 0;

    for (const { productId, quantity } of items) {
        const product = await Product.findById(productId);
        if (!product || !product.isActive) {
            const err = new Error(`Product ${productId} not found`);
            err.statusCode = 404;
            throw err;
        }
        if (product.stock < quantity) {
            const err = new Error(`Insufficient stock for "${product.name}"`);
            err.statusCode = 400;
            throw err;
        }

        const priceAtPurchase = product.price;
        const discountAtPurchase = product.discountPrice || 0;
        const effectivePrice = discountAtPurchase > 0 ? discountAtPurchase : priceAtPurchase;

        orderItems.push({ product: product._id, quantity, priceAtPurchase, discountAtPurchase });
        subtotal += effectivePrice * quantity;

        await Product.findByIdAndUpdate(productId, { $inc: { stock: -quantity } });
    }

    const tax = parseFloat((subtotal * TAX_RATE).toFixed(2));
    const total = parseFloat((subtotal + tax + SHIPPING_COST).toFixed(2));

    const order = new Order({
        user: userId,
        orderNumber: generateOrderNumber(),
        items: orderItems,
        subtotal: parseFloat(subtotal.toFixed(2)),
        tax,
        shippingCost: SHIPPING_COST,
        total,
        shippingAddress,
        status: 'pending',
        paymentStatus: 'unpaid',
    });

    await order.save();
    return order.populate('items.product', 'name images price');
};

const getUserOrders = async (userId, { page = 1, limit = 10 }) => {
    const skip = (Number(page) - 1) * Number(limit);
    const [orders, total] = await Promise.all([
        Order.find({ user: userId })
            .populate('items.product', 'name images')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit)),
        Order.countDocuments({ user: userId }),
    ]);
    return { orders, total, page: Number(page), pages: Math.ceil(total / Number(limit)) };
};

const getOrderById = async (orderId, userId) => {
    const order = await Order.findById(orderId).populate('items.product', 'name images price slug');
    if (!order) {
        const err = new Error('Order not found');
        err.statusCode = 404;
        throw err;
    }
    if (order.user.toString() !== userId.toString()) {
        const err = new Error('Forbidden');
        err.statusCode = 403;
        throw err;
    }
    return order;
};

module.exports = { createOrder, getUserOrders, getOrderById };
