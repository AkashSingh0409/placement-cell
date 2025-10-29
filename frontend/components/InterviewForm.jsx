import { useEffect, useState } from 'react';
import { api } from '../src/api';

export default function InterviewForm({ onCreated }) {
	const [students, setStudents] = useState([]);
	const [companies, setCompanies] = useState([]);
	const [form, setForm] = useState({ student: '', company: '', slotTime: '', result: 'Pending' });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		(async () => {
			const [{ data: s }, { data: c }] = await Promise.all([
				api.get('/students'),
				api.get('/companies'),
			]);
			setStudents(s);
			setCompanies(c);
		})();
	}, []);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((f) => ({ ...f, [name]: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		try {
			await api.post('/interviews', {
				...form,
				slotTime: new Date(form.slotTime).toISOString(),
			});
			setForm({ student: '', company: '', slotTime: '', result: 'Pending' });
			onCreated?.();
		} catch (err) {
			setError(err?.response?.data?.message || 'Failed to create interview');
		} finally {
			setLoading(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow border border-gray-200 space-y-3">
			<h2 className="text-lg font-semibold">Schedule Interview</h2>
			{error && <div className="text-red-600 text-sm">{error}</div>}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
				<select name="student" value={form.student} onChange={handleChange} className="input" required>
					<option value="">Select Student</option>
					{students.map((s) => (
						<option key={s._id} value={s._id}>{s.name} ({s.branch})</option>
					))}
				</select>
				<select name="company" value={form.company} onChange={handleChange} className="input" required>
					<option value="">Select Company</option>
					{companies.map((c) => (
						<option key={c._id} value={c._id}>{c.name} - {c.role}</option>
					))}
				</select>
				<input name="slotTime" value={form.slotTime} onChange={handleChange} type="datetime-local" className="input" required />
				<select name="result" value={form.result} onChange={handleChange} className="input">
					<option>Pending</option>
					<option>Selected</option>
					<option>Rejected</option>
				</select>
			</div>
			<button disabled={loading} className="btn-primary">{loading ? 'Saving...' : 'Save'}</button>
		</form>
	);
}


