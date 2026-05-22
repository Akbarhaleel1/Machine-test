import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getOrders } from '../api/api';
import { toast } from 'react-toastify';

const STATUS_COLORS = {
    pending: '#f39c12', processing: '#3498db', shipped: '#9b59b6',
    delivered: '#27ae60', cancelled: '#e74c3c',
};

const OrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);

    useEffect(() => {
        setLoading(true);
        getOrders({ page, limit: 10 })
            .then((data) => { setOrders(data.orders); setPages(data.pages); })
            .catch(() => toast.error('Failed to load orders'))
            .finally(() => setLoading(false));
    }, [page]);

    if (loading) return <div style={styles.center}>Loading...</div>;

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>My Orders</h2>
            {orders.length === 0 ? (
                <div style={styles.empty}>
                    <p>No orders yet.</p>
                    <Link to="/" style={styles.shopLink}>Start Shopping</Link>
                </div>
            ) : (
                <>
                    {orders.map((order) => (
                        <Link to={`/orders/${order._id}`} key={order._id} style={styles.card}>
                            <div style={styles.cardLeft}>
                                <p style={styles.orderNum}>{order.orderNumber}</p>
                                <p style={styles.date}>{new Date(order.createdAt).toLocaleDateString()}</p>
                                <p style={styles.items}>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                            </div>
                            <div style={styles.cardRight}>
                                <span style={{ ...styles.statusBadge, background: STATUS_COLORS[order.status] || '#888' }}>
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </span>
                                <p style={styles.total}>${order.total.toFixed(2)}</p>
                            </div>
                        </Link>
                    ))}
                    {pages > 1 && (
                        <div style={styles.pagination}>
                            <button onClick={() => setPage(p => p - 1)} disabled={page === 1} style={styles.pageBtn}>Prev</button>
                            <span>Page {page} of {pages}</span>
                            <button onClick={() => setPage(p => p + 1)} disabled={page === pages} style={styles.pageBtn}>Next</button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

const styles = {
    container: { padding: '24px', maxWidth: '800px', margin: '0 auto' },
    title: { marginBottom: '24px', color: '#1a1a2e' },
    center: { textAlign: 'center', padding: '60px', color: '#888' },
    empty: { textAlign: 'center', padding: '60px' },
    shopLink: { display: 'inline-block', marginTop: '16px', padding: '10px 20px', background: '#e94560', color: '#fff', borderRadius: '4px', textDecoration: 'none', fontWeight: 600 },
    card: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', padding: '20px 24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: '16px', textDecoration: 'none', color: 'inherit' },
    cardLeft: {},
    orderNum: { fontWeight: 700, color: '#1a1a2e', margin: '0 0 4px', fontSize: '0.95rem' },
    date: { color: '#888', fontSize: '0.85rem', margin: '0 0 4px' },
    items: { color: '#555', fontSize: '0.85rem', margin: 0 },
    cardRight: { textAlign: 'right' },
    statusBadge: { display: 'inline-block', padding: '4px 10px', borderRadius: '12px', color: '#fff', fontSize: '0.8rem', fontWeight: 600, marginBottom: '8px' },
    total: { fontWeight: 700, fontSize: '1.1rem', color: '#e94560', margin: 0 },
    pagination: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginTop: '24px' },
    pageBtn: { padding: '8px 16px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};

export default OrdersPage;
