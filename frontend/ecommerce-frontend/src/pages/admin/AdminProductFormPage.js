import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProducts, createProduct, updateProduct } from '../../api/api';
import { toast } from 'react-toastify';

const EMPTY = { name: '', description: '', price: '', discountPrice: '', stock: '', category: '', images: '', isActive: true };

const AdminProductFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [form, setForm] = useState(EMPTY);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isEdit) return;
        getProducts({ limit: 100 }).then((data) => {
            const product = data.products.find((p) => p._id === id);
            if (product) {
                setForm({
                    name: product.name,
                    description: product.description,
                    price: product.price,
                    discountPrice: product.discountPrice || '',
                    stock: product.stock,
                    category: product.category,
                    images: (product.images || []).join(', '),
                    isActive: product.isActive,
                });
            }
        }).catch(() => toast.error('Failed to load product'));
    }, [id, isEdit]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.description || !form.price || !form.stock || !form.category) {
            return toast.error('Please fill in all required fields');
        }
        setLoading(true);
        try {
            const payload = {
                name: form.name,
                description: form.description,
                price: Number(form.price),
                discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
                stock: Number(form.stock),
                category: form.category,
                images: form.images ? form.images.split(',').map((s) => s.trim()).filter(Boolean) : [],
                isActive: form.isActive,
            };
            if (isEdit) {
                await updateProduct(id, payload);
                toast.success('Product updated!');
            } else {
                await createProduct(payload);
                toast.success('Product created!');
            }
            navigate('/admin/products');
        } catch (err) {
            toast.error(err.message || 'Failed to save product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>{isEdit ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                {[
                    { name: 'name', label: 'Product Name *', placeholder: 'e.g. Wireless Headphones' },
                    { name: 'category', label: 'Category *', placeholder: 'e.g. Electronics' },
                    { name: 'price', label: 'Price ($) *', placeholder: '29.99', type: 'number' },
                    { name: 'discountPrice', label: 'Discount Price ($)', placeholder: '24.99', type: 'number' },
                    { name: 'stock', label: 'Stock *', placeholder: '100', type: 'number' },
                ].map(({ name, label, placeholder, type = 'text' }) => (
                    <div key={name} style={styles.field}>
                        <label style={styles.label}>{label}</label>
                        <input name={name} value={form[name]} onChange={handleChange}
                            placeholder={placeholder} type={type} min={type === 'number' ? '0' : undefined}
                            step={name === 'price' || name === 'discountPrice' ? '0.01' : undefined}
                            style={styles.input} />
                    </div>
                ))}
                <div style={styles.field}>
                    <label style={styles.label}>Description *</label>
                    <textarea name="description" value={form.description} onChange={handleChange}
                        placeholder="Describe the product..." rows={4} style={{ ...styles.input, resize: 'vertical' }} />
                </div>
                <div style={styles.field}>
                    <label style={styles.label}>Image URLs (comma-separated)</label>
                    <input name="images" value={form.images} onChange={handleChange}
                        placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
                        style={styles.input} />
                </div>
                <div style={styles.field}>
                    <label style={styles.checkLabel}>
                        <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} />
                        {' '}Active (visible to customers)
                    </label>
                </div>
                <div style={styles.btnRow}>
                    <button type="submit" disabled={loading} style={styles.saveBtn}>
                        {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
                    </button>
                    <button type="button" onClick={() => navigate('/admin/products')} style={styles.cancelBtn}>Cancel</button>
                </div>
            </form>
        </div>
    );
};

const styles = {
    container: { padding: '24px', maxWidth: '700px', margin: '0 auto' },
    title: { marginBottom: '24px', color: '#1a1a2e' },
    form: { background: '#fff', padding: '32px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '16px' },
    field: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontWeight: 600, fontSize: '0.9rem', color: '#444' },
    checkLabel: { fontSize: '0.95rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' },
    input: { padding: '10px 12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem' },
    btnRow: { display: 'flex', gap: '12px', marginTop: '8px' },
    saveBtn: { padding: '12px 28px', background: '#e94560', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer' },
    cancelBtn: { padding: '12px 20px', background: '#f0f0f0', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontSize: '0.95rem' },
};

export default AdminProductFormPage;
