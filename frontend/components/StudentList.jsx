import { useEffect, useState } from 'react';
import { api } from '../src/api';

export default function StudentList({ refreshSignal }) {
	const [students, setStudents] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	const fetchStudents = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/students');
			setStudents(data);
		} catch (err) {
			setError('Failed to load students');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchStudents();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [refreshSignal]);

	const onDelete = async (id) => {
		if (!confirm('Delete this student?')) return;
		await api.delete(`/students/${id}`);
		fetchStudents();
	};

	const onQuickEdit = async (student) => {
		const name = prompt('Name', student.name);
		if (name == null) return;
		await api.put(`/students/${student._id}`, { ...student, name });
		fetchStudents();
	};

	if (loading) return <div>Loading students...</div>;
	if (error) return <div className="text-red-600">{error}</div>;

	return (
		<div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
			<table className="w-full text-sm">
				<thead className="bg-gray-100 text-gray-700">
					<tr>
						<th className="text-left p-3">Name</th>
						<th className="text-left p-3">Email</th>
						<th className="text-left p-3">Branch</th>
						<th className="text-left p-3">CGPA</th>
						<th className="text-left p-3">Placed</th>
						<th className="p-3">Actions</th>
					</tr>
				</thead>
				<tbody>
					{students.map((s) => (
						<tr key={s._id} className="border-t">
							<td className="p-3">{s.name}</td>
							<td className="p-3">{s.email}</td>
							<td className="p-3">{s.branch}</td>
							<td className="p-3">{s.cgpa}</td>
							<td className="p-3">{s.placed ? 'Yes' : 'No'}</td>
							<td className="p-3 space-x-2 text-right">
								<button className="btn" onClick={() => onQuickEdit(s)}>Edit</button>
								<button className="btn-danger" onClick={() => onDelete(s._id)}>Delete</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}


