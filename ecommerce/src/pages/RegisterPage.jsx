import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const RegisterPage = () => {
    const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await register(formData);
            alert('Registration successful! Please log in.');
            navigate('/login');
        } catch (err) {
            setError('Failed to register. The email might already be in use.');
            console.error('Registration error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4">
            <div className="max-w-md w-full">
                <div className="card p-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Create Account</h2>
                    {error && <p className="text-red-500 text-center mb-4">{error}</p>}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <input name="firstName" type="text" value={formData.firstName} onChange={handleChange} placeholder="First Name" required className="form-input" />
                        <input name="lastName" type="text" value={formData.lastName} onChange={handleChange} placeholder="Last Name" required className="form-input" />
                        <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" required className="form-input" />
                        <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Password" required className="form-input" />
                        <button type="submit" disabled={loading} className="btn btn-primary w-full">{loading ? 'Registering...' : 'Register'}</button>
                    </form>
                    <p className="text-center mt-4">Already have an account? <Link to="/login" className="text-purple-600 hover:underline">Log in</Link></p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
