import { useState } from 'react';
import { api } from '../api';
import { setToken } from '../auth';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterPage() {
	const [form, setForm] = useState({ name: '', email: '', password: '' });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((f) => ({ ...f, [name]: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		try {
			const { data } = await api.post('/auth/register', form);
			setToken(data.token);
			navigate('/students');
		} catch (err) {
			setError(err?.response?.data?.message || 'Registration failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="container py-10 max-w-md">
			<h1 className="text-2xl font-semibold mb-4">Register</h1>
			<form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow border border-gray-200 space-y-3">
				{error && <div className="text-red-600 text-sm">{error}</div>}
				<input className="input" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
				<input className="input" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
				<input className="input" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
				<button className="btn-primary" disabled={loading}>{loading ? 'Registering...' : 'Register'}</button>
			</form>
			<p className="mt-3 text-sm">Have an account? <Link to="/login" className="underline">Login</Link></p>
		</div>
	);
}


