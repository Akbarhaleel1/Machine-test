import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const RegisterPage = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.password) return toast.error('All fields are required');
        if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
        setLoading(true);
        try {
            await register(form.name, form.email, form.password);
            toast.success('Account created!');
            navigate('/');
        } catch (err) {
            toast.error(err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Create Account</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.field}>
                        <label style={styles.label}>Name</label>
                        <input name="name" value={form.name} onChange={handleChange}
                            style={styles.input} placeholder="John Doe" required />
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Email</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange}
                            style={styles.input} placeholder="you@example.com" required />
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Password</label>
                        <input type="password" name="password" value={form.password} onChange={handleChange}
                            style={styles.input} placeholder="Min 6 characters" required />
                    </div>
                    <button type="submit" disabled={loading} style={styles.btn}>
                        {loading ? 'Creating...' : 'Create Account'}
                    </button>
                </form>
                <p style={styles.footer}>
                    Already have an account? <Link to="/login" style={styles.link}>Sign In</Link>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' },
    card: { background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' },
    title: { textAlign: 'center', marginBottom: '28px', color: '#1a1a2e' },
    form: { display: 'flex', flexDirection: 'column', gap: '16px' },
    field: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontWeight: 600, fontSize: '0.9rem', color: '#444' },
    input: { padding: '10px 12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem', outline: 'none' },
    btn: { padding: '12px', background: '#e94560', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', marginTop: '8px' },
    footer: { textAlign: 'center', marginTop: '20px', color: '#666' },
    link: { color: '#e94560', textDecoration: 'none', fontWeight: 600 },
};

export default RegisterPage;
