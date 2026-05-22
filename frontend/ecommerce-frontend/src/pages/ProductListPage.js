import React, { useState, useEffect, useCallback } from 'react';
import { getProducts } from '../api/api';
import ProductCard from '../components/ProductCard';
import { toast } from 'react-toastify';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty'];

const ProductListPage = () => {
    const [products, setProducts] = useState([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [inStock, setInStock] = useState(false);
    const [sortBy, setSortBy] = useState('createdAt');
    const [order, setOrder] = useState('desc');

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        try {
            const params = { page, limit: 9 };
            if (search) params.search = search;
            if (category && category !== 'All') params.category = category;
            if (minPrice) params.minPrice = minPrice;
            if (maxPrice) params.maxPrice = maxPrice;
            if (inStock) params.inStock = 'true';
            params.sortBy = sortBy;
            params.order = order;

            const data = await getProducts(params);
            setProducts(data.products);
            setTotal(data.total);
            setPages(data.pages);
        } catch (err) {
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    }, [page, search, category, minPrice, maxPrice, inStock, sortBy, order]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        fetchProducts();
    };

    return (
        <div style={styles.container}>
            <div style={styles.sidebar}>
                <h3 style={styles.sidebarTitle}>Filters</h3>
                <form onSubmit={handleSearch} style={styles.searchForm}>
                    <input value={search} onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search products..." style={styles.input} />
                    <button type="submit" style={styles.searchBtn}>Search</button>
                </form>
                <div style={styles.filterGroup}>
                    <label style={styles.filterLabel}>Category</label>
                    {CATEGORIES.map((cat) => (
                        <label key={cat} style={styles.radioLabel}>
                            <input type="radio" name="category" value={cat === 'All' ? '' : cat}
                                checked={category === (cat === 'All' ? '' : cat)}
                                onChange={(e) => { setCategory(e.target.value); setPage(1); }} />
                            {' '}{cat}
                        </label>
                    ))}
                </div>
                <div style={styles.filterGroup}>
                    <label style={styles.filterLabel}>Price Range</label>
                    <div style={styles.priceRow}>
                        <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)}
                            placeholder="Min $" style={{ ...styles.input, width: '80px' }} type="number" min="0" />
                        <span>–</span>
                        <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}
                            placeholder="Max $" style={{ ...styles.input, width: '80px' }} type="number" min="0" />
                    </div>
                </div>
                <div style={styles.filterGroup}>
                    <label style={styles.radioLabel}>
                        <input type="checkbox" checked={inStock} onChange={(e) => { setInStock(e.target.checked); setPage(1); }} />
                        {' '}In Stock Only
                    </label>
                </div>
                <div style={styles.filterGroup}>
                    <label style={styles.filterLabel}>Sort By</label>
                    <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }} style={styles.select}>
                        <option value="createdAt">Newest</option>
                        <option value="price">Price</option>
                    </select>
                    <select value={order} onChange={(e) => { setOrder(e.target.value); setPage(1); }} style={styles.select}>
                        <option value="desc">Descending</option>
                        <option value="asc">Ascending</option>
                    </select>
                </div>
                <button onClick={() => { setSearch(''); setCategory(''); setMinPrice(''); setMaxPrice(''); setInStock(false); setSortBy('createdAt'); setOrder('desc'); setPage(1); }}
                    style={styles.clearBtn}>Clear Filters</button>
            </div>
            <div style={styles.main}>
                <div style={styles.header}>
                    <h2 style={{ margin: 0 }}>Products</h2>
                    <span style={styles.count}>{total} item{total !== 1 ? 's' : ''}</span>
                </div>
                {loading ? (
                    <div style={styles.loading}>Loading...</div>
                ) : products.length === 0 ? (
                    <div style={styles.empty}>No products found.</div>
                ) : (
                    <div style={styles.grid}>
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
                {pages > 1 && (
                    <div style={styles.pagination}>
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={styles.pageBtn}>Prev</button>
                        <span style={{ padding: '0 12px' }}>Page {page} of {pages}</span>
                        <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} style={styles.pageBtn}>Next</button>
                    </div>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', gap: '24px', padding: '24px', maxWidth: '1200px', margin: '0 auto' },
    sidebar: { width: '220px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '16px' },
    sidebarTitle: { margin: '0 0 8px', color: '#1a1a2e', fontSize: '1.1rem' },
    searchForm: { display: 'flex', flexDirection: 'column', gap: '8px' },
    filterGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
    filterLabel: { fontWeight: 700, fontSize: '0.85rem', color: '#444', marginBottom: '4px' },
    radioLabel: { fontSize: '0.9rem', cursor: 'pointer' },
    priceRow: { display: 'flex', alignItems: 'center', gap: '8px' },
    input: { padding: '8px 10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.9rem', width: '100%' },
    searchBtn: { padding: '8px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 },
    select: { padding: '6px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.85rem', marginBottom: '6px' },
    clearBtn: { padding: '8px', background: '#f0f0f0', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' },
    main: { flex: 1 },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
    count: { color: '#888', fontSize: '0.9rem' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' },
    loading: { textAlign: 'center', padding: '60px', color: '#888' },
    empty: { textAlign: 'center', padding: '60px', color: '#888' },
    pagination: { display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '32px', gap: '8px' },
    pageBtn: { padding: '8px 16px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};

export default ProductListPage;
