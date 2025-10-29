import { useEffect, useState } from 'react';
import { api } from '../src/api';

export default function CompanyList({ refreshSignal }) {
	const [companies, setCompanies] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	const fetchCompanies = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/companies');
			setCompanies(data);
		} catch (err) {
			setError('Failed to load companies');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchCompanies();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [refreshSignal]);

	const onDelete = async (id) => {
		if (!confirm('Delete this company?')) return;
		await api.delete(`/companies/${id}`);
		fetchCompanies();
	};

	const onQuickEdit = async (company) => {
		const name = prompt('Name', company.name);
		if (name == null) return;
		await api.put(`/companies/${company._id}`, { ...company, name });
		fetchCompanies();
	};

	if (loading) return <div>Loading companies...</div>;
	if (error) return <div className="text-red-600">{error}</div>;

	return (
		<div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
			<table className="w-full text-sm">
				<thead className="bg-gray-100 text-gray-700">
					<tr>
						<th className="text-left p-3">Name</th>
						<th className="text-left p-3">Role</th>
						<th className="text-left p-3">Package</th>
						<th className="text-left p-3">Visit Date</th>
						<th className="p-3">Actions</th>
					</tr>
				</thead>
				<tbody>
					{companies.map((c) => (
						<tr key={c._id} className="border-t">
							<td className="p-3">{c.name}</td>
							<td className="p-3">{c.role}</td>
							<td className="p-3">{c.package} LPA</td>
							<td className="p-3">{new Date(c.visitDate).toLocaleDateString()}</td>
							<td className="p-3 space-x-2 text-right">
								<button className="btn" onClick={() => onQuickEdit(c)}>Edit</button>
								<button className="btn-danger" onClick={() => onDelete(c._id)}>Delete</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}


