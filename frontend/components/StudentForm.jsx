import { useState } from 'react';
import { api } from '../src/api';

export default function StudentForm({ onCreated }) {
	const [form, setForm] = useState({ name: '', email: '', branch: '', cgpa: '', placed: false });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		try {
			await api.post('/students', {
				...form,
				cgpa: Number(form.cgpa),
			});
			setForm({ name: '', email: '', branch: '', cgpa: '', placed: false });
			onCreated?.();
		} catch (err) {
			setError(err?.response?.data?.message || 'Failed to create student');
		} finally {
			setLoading(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow border border-gray-200 space-y-3">
			<h2 className="text-lg font-semibold">Add Student</h2>
			{error && <div className="text-red-600 text-sm">{error}</div>}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
				<input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="input" required />
				<input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" className="input" required />
				<input name="branch" value={form.branch} onChange={handleChange} placeholder="Branch" className="input" required />
				<input name="cgpa" value={form.cgpa} onChange={handleChange} placeholder="CGPA" type="number" step="0.01" min="0" max="10" className="input" required />
			</div>
			<label className="flex items-center gap-2">
				<input type="checkbox" name="placed" checked={form.placed} onChange={handleChange} />
				<span>Placed</span>
			</label>
			<button disabled={loading} className="btn-primary">{loading ? 'Saving...' : 'Save'}</button>
		</form>
	);
}


