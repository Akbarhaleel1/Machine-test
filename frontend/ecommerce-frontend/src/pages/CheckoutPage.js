import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { createOrder } from '../api/api';
import { toast } from 'react-toastify';

const CheckoutPage = () => {
    const { cartItems, cartTotal, clearCart } = useContext(CartContext);
    useContext(AuthContext);
    const navigate = useNavigate();
    const [address, setAddress] = useState({ street: '', city: '', state: '', zip: '', country: '' });
    const [loading, setLoading] = useState(false);

    const TAX_RATE = 0.08;
    const SHIPPING = 5.99;
    const tax = cartTotal * TAX_RATE;
    const total = cartTotal + tax + SHIPPING;

    const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        if (cartItems.length === 0) return toast.error('Your cart is empty');
        const missing = Object.entries(address).find(([, v]) => !v.trim());
        if (missing) return toast.error('Please fill in all address fields');

        setLoading(true);
        try {
            const items = cartItems.map((item) => ({ productId: item._id, quantity: item.quantity }));
            const order = await createOrder({ items, shippingAddress: address });
            clearCart();
            toast.success('Order placed successfully!');
            navigate(`/orders/${order._id}`);
        } catch (err) {
            toast.error(err.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Checkout</h2>
            <div style={styles.layout}>
                <form onSubmit={handlePlaceOrder} style={styles.form}>
                    <h3 style={styles.sectionTitle}>Shipping Address</h3>
                    {[
                        { name: 'street', placeholder: '123 Main St', label: 'Street' },
                        { name: 'city', placeholder: 'New York', label: 'City' },
                        { name: 'state', placeholder: 'NY', label: 'State' },
                        { name: 'zip', placeholder: '10001', label: 'ZIP Code' },
                        { name: 'country', placeholder: 'US', label: 'Country' },
                    ].map(({ name, placeholder, label }) => (
                        <div key={name} style={styles.field}>
                            <label style={styles.label}>{label}</label>
                            <input name={name} value={address[name]} onChange={handleChange}
                                placeholder={placeholder} required style={styles.input} />
                        </div>
                    ))}
                    <p style={styles.payNote}>💳 Payment: Cash on Delivery (demo mode)</p>
                    <button type="submit" disabled={loading} style={styles.placeBtn}>
                        {loading ? 'Placing Order...' : 'Place Order'}
                    </button>
                </form>
                <div style={styles.summary}>
                    <h3 style={styles.sectionTitle}>Order Summary</h3>
                    {cartItems.map((item) => {
                        const price = item.discountPrice || item.price;
                        return (
                            <div key={item._id} style={styles.summaryItem}>
                                <span>{item.name} × {item.quantity}</span>
                                <span>${(price * item.quantity).toFixed(2)}</span>
                            </div>
                        );
                    })}
                    <div style={styles.divider} />
                    <div style={styles.row}><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                    <div style={styles.row}><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                    <div style={styles.row}><span>Shipping</span><span>${SHIPPING.toFixed(2)}</span></div>
                    <div style={{ ...styles.row, fontWeight: 700, fontSize: '1.1rem', marginTop: '8px' }}>
                        <span>Total</span><span>${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px', maxWidth: '1000px', margin: '0 auto' },
    title: { marginBottom: '24px', color: '#1a1a2e' },
    layout: { display: 'flex', gap: '32px', flexWrap: 'wrap' },
    form: { flex: 1, minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '14px', background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    sectionTitle: { marginTop: 0, marginBottom: '12px', color: '#1a1a2e' },
    field: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontWeight: 600, fontSize: '0.9rem', color: '#444' },
    input: { padding: '10px 12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem' },
    payNote: { background: '#f9f9f9', padding: '10px', borderRadius: '4px', fontSize: '0.9rem', color: '#555', margin: 0 },
    placeBtn: { padding: '14px', background: '#e94560', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', marginTop: '8px' },
    summary: { width: '280px', background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', height: 'fit-content' },
    summaryItem: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', color: '#555' },
    divider: { borderTop: '1px solid #eee', margin: '12px 0' },
    row: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#555' },
};

export default CheckoutPage;
