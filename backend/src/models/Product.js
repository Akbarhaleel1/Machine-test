const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true, lowercase: true },
        description: { type: String, required: true },
        price: { type: Number, required: true, min: 0 },
        discountPrice: { type: Number, min: 0, default: null },
        stock: { type: Number, required: true, min: 0, default: 0 },
        category: { type: String, required: true, trim: true },
        images: [{ type: String }],
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

productSchema.index({ name: 'text', category: 'text' });
productSchema.index({ price: 1 });
productSchema.index({ category: 1 });

module.exports = mongoose.model('Product', productSchema);
