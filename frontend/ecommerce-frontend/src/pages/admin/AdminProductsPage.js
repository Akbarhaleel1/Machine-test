import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProducts, deleteProduct } from '../../api/api';
import { toast } from 'react-toastify';

const AdminProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const navigate = useNavigate();

    const fetchAll = (p) => {
        setLoading(true);
        getProducts({ page: p, limit: 10 })
            .then((data) => { setProducts(data.products); setPages(data.pages); })
            .catch(() => toast.error('Failed to load products'))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchAll(page); }, [page]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Delete "${name}"?`)) return;
        try {
            await deleteProduct(id);
            toast.success('Product deleted');
            fetchAll(page);
        } catch (err) {
            toast.error(err.message || 'Delete failed');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Product Management</h2>
                <button onClick={() => navigate('/admin/products/new')} style={styles.addBtn}>+ Add Product</button>
            </div>
            {loading ? (
                <div style={styles.center}>Loading...</div>
            ) : (
                <div style={styles.tableWrap}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.thead}>
                                <th style={styles.th}>Name</th>
                                <th style={styles.th}>Category</th>
                                <th style={styles.th}>Price</th>
                                <th style={styles.th}>Stock</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((p) => (
                                <tr key={p._id} style={styles.tr}>
                                    <td style={styles.td}>{p.name}</td>
                                    <td style={styles.td}>{p.category}</td>
                                    <td style={styles.td}>${p.price.toFixed(2)}</td>
                                    <td style={styles.td}>{p.stock}</td>
                                    <td style={styles.td}>
                                        <span style={{ color: p.isActive ? '#27ae60' : '#e74c3c', fontWeight: 600 }}>
                                            {p.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td style={styles.td}>
                                        <Link to={`/admin/products/${p._id}/edit`} style={styles.editLink}>Edit</Link>
                                        <button onClick={() => handleDelete(p._id, p.name)} style={styles.deleteBtn}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {products.length === 0 && <p style={styles.center}>No products found.</p>}
                </div>
            )}
            {pages > 1 && (
                <div style={styles.pagination}>
                    <button onClick={() => setPage(p => p - 1)} disabled={page === 1} style={styles.pageBtn}>Prev</button>
                    <span>Page {page} of {pages}</span>
                    <button onClick={() => setPage(p => p + 1)} disabled={page === pages} style={styles.pageBtn}>Next</button>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: { padding: '24px', maxWidth: '1100px', margin: '0 auto' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
    title: { margin: 0, color: '#1a1a2e' },
    addBtn: { padding: '10px 20px', background: '#e94560', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 700, fontSize: '0.95rem' },
    center: { textAlign: 'center', padding: '40px', color: '#888' },
    tableWrap: { background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'auto' },
    table: { width: '100%', borderCollapse: 'collapse' },
    thead: { background: '#f4f4f4' },
    th: { padding: '12px 16px', textAlign: 'left', fontWeight: 700, fontSize: '0.85rem', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px' },
    tr: { borderBottom: '1px solid #f0f0f0' },
    td: { padding: '14px 16px', fontSize: '0.95rem', color: '#333' },
    editLink: { marginRight: '12px', color: '#3498db', textDecoration: 'none', fontWeight: 600 },
    deleteBtn: { background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' },
    pagination: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginTop: '24px' },
    pageBtn: { padding: '8px 16px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};

export default AdminProductsPage;
