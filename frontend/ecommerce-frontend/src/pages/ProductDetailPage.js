import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductBySlug } from '../api/api';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-toastify';

const ProductDetailPage = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        getProductBySlug(slug)
            .then(setProduct)
            .catch(() => { toast.error('Product not found'); navigate('/'); })
            .finally(() => setLoading(false));
    }, [slug, navigate]);

    if (loading) return <div style={styles.center}>Loading...</div>;
    if (!product) return null;

    const displayPrice = product.discountPrice || product.price;
    const hasDiscount = product.discountPrice && product.discountPrice < product.price;

    const handleAdd = () => {
        addToCart(product, qty);
        toast.success(`${qty}x ${product.name} added to cart!`);
    };

    return (
        <div style={styles.container}>
            <div style={styles.imgSection}>
                {product.images && product.images[0]
                    ? <img src={product.images[0]} alt={product.name} style={styles.img} />
                    : <div style={styles.placeholder}>No Image Available</div>
                }
            </div>
            <div style={styles.infoSection}>
                <p style={styles.category}>{product.category}</p>
                <h1 style={styles.name}>{product.name}</h1>
                <div style={styles.priceRow}>
                    <span style={styles.price}>${displayPrice.toFixed(2)}</span>
                    {hasDiscount && <span style={styles.original}>${product.price.toFixed(2)}</span>}
                    {hasDiscount && <span style={styles.discount}>Save ${(product.price - product.discountPrice).toFixed(2)}</span>}
                </div>
                <p style={{ color: product.stock > 0 ? '#27ae60' : '#e74c3c', fontWeight: 600 }}>
                    {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </p>
                <p style={styles.description}>{product.description}</p>
                {product.stock > 0 && (
                    <div style={styles.qtyRow}>
                        <label style={styles.qtyLabel}>Quantity:</label>
                        <input type="number" min="1" max={product.stock} value={qty}
                            onChange={(e) => setQty(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
                            style={styles.qtyInput} />
                    </div>
                )}
                <div style={styles.btnRow}>
                    <button onClick={handleAdd} disabled={product.stock === 0} style={{
                        ...styles.addBtn,
                        background: product.stock === 0 ? '#ccc' : '#e94560',
                        cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                    }}>
                        Add to Cart
                    </button>
                    <button onClick={() => navigate(-1)} style={styles.backBtn}>← Back</button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    center: { textAlign: 'center', padding: '60px', color: '#888' },
    container: { display: 'flex', gap: '40px', padding: '40px', maxWidth: '1000px', margin: '0 auto', flexWrap: 'wrap' },
    imgSection: { flex: '0 0 400px', maxWidth: '100%' },
    img: { width: '100%', borderRadius: '8px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' },
    placeholder: { width: '100%', height: '350px', background: '#f4f4f4', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', color: '#999' },
    infoSection: { flex: 1, minWidth: '280px' },
    category: { color: '#888', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '8px' },
    name: { fontSize: '1.8rem', marginBottom: '16px', color: '#1a1a2e' },
    priceRow: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' },
    price: { fontSize: '1.8rem', fontWeight: 700, color: '#e94560' },
    original: { fontSize: '1.1rem', color: '#999', textDecoration: 'line-through' },
    discount: { background: '#e94560', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.85rem' },
    description: { lineHeight: 1.7, color: '#555', marginTop: '20px', marginBottom: '24px' },
    qtyRow: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' },
    qtyLabel: { fontWeight: 600, color: '#444' },
    qtyInput: { width: '70px', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem', textAlign: 'center' },
    btnRow: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
    addBtn: { padding: '12px 28px', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 700 },
    backBtn: { padding: '12px 20px', background: '#f0f0f0', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontSize: '0.95rem' },
};

export default ProductDetailPage;
