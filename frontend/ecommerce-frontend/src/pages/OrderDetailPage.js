import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrderById } from '../api/api';
import { toast } from 'react-toastify';

const STATUS_COLORS = {
    pending: '#f39c12', processing: '#3498db', shipped: '#9b59b6',
    delivered: '#27ae60', cancelled: '#e74c3c',
};

const OrderDetailPage = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getOrderById(id)
            .then(setOrder)
            .catch(() => toast.error('Failed to load order'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div style={styles.center}>Loading...</div>;
    if (!order) return <div style={styles.center}>Order not found.</div>;

    const addr = order.shippingAddress;

    return (
        <div style={styles.container}>
            <Link to="/orders" style={styles.back}>← Back to Orders</Link>
            <div style={styles.header}>
                <div>
                    <h2 style={styles.title}>{order.orderNumber}</h2>
                    <p style={styles.date}>{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <span style={{ ...styles.badge, background: STATUS_COLORS[order.status] || '#888' }}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
            </div>
            <div style={styles.grid}>
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Items</h3>
                    {order.items.map((item, i) => {
                        const price = item.discountAtPurchase > 0 ? item.discountAtPurchase : item.priceAtPurchase;
                        return (
                            <div key={i} style={styles.item}>
                                <div style={styles.itemLeft}>
                                    {item.product?.images?.[0] &&
                                        <img src={item.product.images[0]} alt={item.product.name} style={styles.itemImg} />
                                    }
                                    <div>
                                        <p style={styles.itemName}>{item.product?.name || 'Product'}</p>
                                        <p style={styles.itemMeta}>Qty: {item.quantity} × ${price.toFixed(2)}</p>
                                    </div>
                                </div>
                                <p style={styles.itemTotal}>${(price * item.quantity).toFixed(2)}</p>
                            </div>
                        );
                    })}
                </div>
                <div>
                    <div style={styles.card}>
                        <h3 style={styles.cardTitle}>Shipping Address</h3>
                        <p style={styles.addrLine}>{addr.street}</p>
                        <p style={styles.addrLine}>{addr.city}, {addr.state} {addr.zip}</p>
                        <p style={styles.addrLine}>{addr.country}</p>
                    </div>
                    <div style={{ ...styles.card, marginTop: '16px' }}>
                        <h3 style={styles.cardTitle}>Order Totals</h3>
                        <div style={styles.row}><span>Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
                        <div style={styles.row}><span>Tax</span><span>${order.tax.toFixed(2)}</span></div>
                        <div style={styles.row}><span>Shipping</span><span>${order.shippingCost.toFixed(2)}</span></div>
                        <div style={{ ...styles.row, fontWeight: 700, fontSize: '1.1rem', borderTop: '1px solid #eee', paddingTop: '8px', marginTop: '8px' }}>
                            <span>Total</span><span>${order.total.toFixed(2)}</span>
                        </div>
                        <div style={styles.row}><span>Payment</span><span>{order.paymentStatus}</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px', maxWidth: '900px', margin: '0 auto' },
    center: { textAlign: 'center', padding: '60px', color: '#888' },
    back: { color: '#e94560', textDecoration: 'none', fontSize: '0.9rem' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', margin: '16px 0 24px', flexWrap: 'wrap', gap: '12px' },
    title: { margin: '0 0 4px', color: '#1a1a2e' },
    date: { color: '#888', margin: 0, fontSize: '0.9rem' },
    badge: { padding: '6px 14px', borderRadius: '12px', color: '#fff', fontWeight: 600, fontSize: '0.9rem' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px', flexWrap: 'wrap' },
    card: { background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    cardTitle: { marginTop: 0, marginBottom: '16px', color: '#1a1a2e', fontSize: '1rem' },
    item: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', marginBottom: '12px', borderBottom: '1px solid #f0f0f0' },
    itemLeft: { display: 'flex', alignItems: 'center', gap: '12px' },
    itemImg: { width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px' },
    itemName: { margin: '0 0 4px', fontWeight: 600, fontSize: '0.95rem', color: '#1a1a2e' },
    itemMeta: { margin: 0, color: '#888', fontSize: '0.85rem' },
    itemTotal: { fontWeight: 700, color: '#e94560', margin: 0 },
    addrLine: { margin: '0 0 4px', color: '#555', fontSize: '0.95rem' },
    row: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#555' },
};

export default OrderDetailPage;
