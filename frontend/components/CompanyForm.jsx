import { useState } from 'react';
import { api } from '../src/api';

export default function CompanyForm({ onCreated }) {
	const [form, setForm] = useState({ name: '', role: '', package: '', visitDate: '' });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((f) => ({ ...f, [name]: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		try {
			await api.post('/companies', {
				...form,
				package: Number(form.package),
				visitDate: new Date(form.visitDate).toISOString(),
			});
			setForm({ name: '', role: '', package: '', visitDate: '' });
			onCreated?.();
		} catch (err) {
			setError(err?.response?.data?.message || 'Failed to create company');
		} finally {
			setLoading(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow border border-gray-200 space-y-3">
			<h2 className="text-lg font-semibold">Add Company</h2>
			{error && <div className="text-red-600 text-sm">{error}</div>}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
				<input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="input" required />
				<input name="role" value={form.role} onChange={handleChange} placeholder="Role" className="input" required />
				<input name="package" value={form.package} onChange={handleChange} placeholder="Package (LPA)" type="number" step="0.1" min="0" className="input" required />
				<input name="visitDate" value={form.visitDate} onChange={handleChange} placeholder="Visit Date" type="date" className="input" required />
			</div>
			<button disabled={loading} className="btn-primary">{loading ? 'Saving...' : 'Save'}</button>
		</form>
	);
}


