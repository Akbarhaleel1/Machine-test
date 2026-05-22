import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartCount } = useContext(CartContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={styles.nav}>
            <Link to="/" style={styles.brand}>ShopNow</Link>
            <div style={styles.links}>
                <Link to="/" style={styles.link}>Products</Link>
                <Link to="/cart" style={styles.link}>
                    Cart {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
                </Link>
                {user ? (
                    <>
                        <Link to="/orders" style={styles.link}>My Orders</Link>
                        {user.role === 'admin' && (
                            <Link to="/admin/products" style={styles.link}>Admin</Link>
                        )}
                        <button onClick={handleLogout} style={styles.btn}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={styles.link}>Login</Link>
                        <Link to="/register" style={styles.link}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

const styles = {
    nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#1a1a2e', color: '#fff', position: 'sticky', top: 0, zIndex: 100 },
    brand: { color: '#e94560', fontSize: '1.4rem', fontWeight: 700, textDecoration: 'none' },
    links: { display: 'flex', alignItems: 'center', gap: '20px' },
    link: { color: '#fff', textDecoration: 'none', fontSize: '0.95rem' },
    btn: { background: '#e94560', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' },
    badge: { background: '#e94560', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '0.75rem', marginLeft: '4px' },
};

export default Navbar;
