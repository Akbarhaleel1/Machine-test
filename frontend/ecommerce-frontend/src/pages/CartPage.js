import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div style={styles.empty}>
                <h2>Your cart is empty</h2>
                <Link to="/" style={styles.continueBtn}>Continue Shopping</Link>
            </div>
        );
    }

    const TAX_RATE = 0.08;
    const SHIPPING = 5.99;
    const tax = cartTotal * TAX_RATE;
    const total = cartTotal + tax + SHIPPING;

    const handleCheckout = () => {
        if (!user) return navigate('/login');
        navigate('/checkout');
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Shopping Cart</h2>
            <div style={styles.layout}>
                <div style={styles.itemsSection}>
                    {cartItems.map((item) => {
                        const price = item.discountPrice || item.price;
                        return (
                            <div key={item._id} style={styles.item}>
                                <div style={styles.imgWrap}>
                                    {item.images && item.images[0]
                                        ? <img src={item.images[0]} alt={item.name} style={styles.img} />
                                        : <div style={styles.placeholder}>No Img</div>
                                    }
                                </div>
                                <div style={styles.itemInfo}>
                                    <Link to={`/products/${item.slug}`} style={styles.itemName}>{item.name}</Link>
                                    <p style={styles.itemPrice}>${price.toFixed(2)} each</p>
                                </div>
                                <div style={styles.qtyControls}>
                                    <button onClick={() => updateQuantity(item._id, item.quantity - 1)} style={styles.qtyBtn}>−</button>
                                    <span style={styles.qty}>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)} style={styles.qtyBtn}>+</button>
                                </div>
                                <div style={styles.lineTotal}>${(price * item.quantity).toFixed(2)}</div>
                                <button onClick={() => removeFromCart(item._id)} style={styles.removeBtn}>✕</button>
                            </div>
                        );
                    })}
                </div>
                <div style={styles.summary}>
                    <h3 style={styles.summaryTitle}>Order Summary</h3>
                    <div style={styles.row}><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                    <div style={styles.row}><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                    <div style={styles.row}><span>Shipping</span><span>${SHIPPING.toFixed(2)}</span></div>
                    <div style={{ ...styles.row, fontWeight: 700, fontSize: '1.1rem', borderTop: '1px solid #ddd', paddingTop: '12px' }}>
                        <span>Total</span><span>${total.toFixed(2)}</span>
                    </div>
                    <button onClick={handleCheckout} style={styles.checkoutBtn}>Proceed to Checkout</button>
                    <Link to="/" style={styles.continueLink}>← Continue Shopping</Link>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px', maxWidth: '1100px', margin: '0 auto' },
    title: { marginBottom: '24px', color: '#1a1a2e' },
    layout: { display: 'flex', gap: '32px', flexWrap: 'wrap' },
    itemsSection: { flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '16px' },
    item: { display: 'flex', alignItems: 'center', gap: '16px', background: '#fff', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', flexWrap: 'wrap' },
    imgWrap: { width: '80px', height: '80px', flexShrink: 0, borderRadius: '4px', overflow: 'hidden', background: '#f4f4f4' },
    img: { width: '100%', height: '100%', objectFit: 'cover' },
    placeholder: { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: '#999' },
    itemInfo: { flex: 1, minWidth: '120px' },
    itemName: { color: '#1a1a2e', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem' },
    itemPrice: { color: '#888', fontSize: '0.85rem', margin: '4px 0 0' },
    qtyControls: { display: 'flex', alignItems: 'center', gap: '8px' },
    qtyBtn: { width: '28px', height: '28px', border: '1px solid #ddd', background: '#f4f4f4', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    qty: { width: '32px', textAlign: 'center', fontWeight: 600 },
    lineTotal: { fontWeight: 700, color: '#e94560', minWidth: '64px', textAlign: 'right' },
    removeBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#ccc', fontSize: '1.1rem', padding: '4px' },
    summary: { width: '280px', background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', height: 'fit-content' },
    summaryTitle: { marginTop: 0, marginBottom: '16px', color: '#1a1a2e' },
    row: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#555' },
    checkoutBtn: { display: 'block', width: '100%', padding: '12px', background: '#e94560', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', marginTop: '16px' },
    continueLink: { display: 'block', textAlign: 'center', marginTop: '12px', color: '#888', fontSize: '0.9rem', textDecoration: 'none' },
    empty: { textAlign: 'center', padding: '80px 24px' },
    continueBtn: { display: 'inline-block', marginTop: '16px', padding: '12px 24px', background: '#e94560', color: '#fff', borderRadius: '4px', textDecoration: 'none', fontWeight: 600 },
};

export default CartPage;
