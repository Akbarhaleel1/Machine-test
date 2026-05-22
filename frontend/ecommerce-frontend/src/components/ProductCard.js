import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    const handleAdd = () => {
        addToCart(product, 1);
        toast.success(`${product.name} added to cart!`);
    };

    const displayPrice = product.discountPrice || product.price;
    const hasDiscount = product.discountPrice && product.discountPrice < product.price;

    return (
        <div style={styles.card}>
            <Link to={`/products/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={styles.imgWrap}>
                    {product.images && product.images[0]
                        ? <img src={product.images[0]} alt={product.name} style={styles.img} />
                        : <div style={styles.placeholder}>No Image</div>
                    }
                </div>
                <div style={styles.info}>
                    <p style={styles.category}>{product.category}</p>
                    <h3 style={styles.name}>{product.name}</h3>
                    <div style={styles.priceRow}>
                        <span style={styles.price}>${displayPrice.toFixed(2)}</span>
                        {hasDiscount && <span style={styles.original}>${product.price.toFixed(2)}</span>}
                    </div>
                    <p style={{ fontSize: '0.8rem', color: product.stock > 0 ? '#27ae60' : '#e74c3c' }}>
                        {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                    </p>
                </div>
            </Link>
            <button onClick={handleAdd} disabled={product.stock === 0} style={{
                ...styles.addBtn,
                background: product.stock === 0 ? '#ccc' : '#e94560',
                cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
            }}>
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    );
};

const styles = {
    card: { background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden', display: 'flex', flexDirection: 'column' },
    imgWrap: { height: '200px', overflow: 'hidden', background: '#f4f4f4' },
    img: { width: '100%', height: '100%', objectFit: 'cover' },
    placeholder: { height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', fontSize: '0.9rem' },
    info: { padding: '12px' },
    category: { fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', margin: '0 0 4px' },
    name: { margin: '0 0 8px', fontSize: '1rem', fontWeight: 600 },
    priceRow: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' },
    price: { fontSize: '1.1rem', fontWeight: 700, color: '#e94560' },
    original: { fontSize: '0.85rem', color: '#999', textDecoration: 'line-through' },
    addBtn: { margin: '0 12px 12px', color: '#fff', border: 'none', padding: '8px', borderRadius: '4px', fontWeight: 600, transition: 'opacity 0.2s' },
};

export default ProductCard;
