import { useEffect, useState } from 'react';
import { api } from '../src/api';

export default function InterviewList({ refreshSignal }) {
	const [interviews, setInterviews] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	const fetchInterviews = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/interviews');
			setInterviews(data);
		} catch (err) {
			setError('Failed to load interviews');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchInterviews();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [refreshSignal]);

	const onDelete = async (id) => {
		if (!confirm('Delete this interview?')) return;
		await api.delete(`/interviews/${id}`);
		fetchInterviews();
	};

	const onChangeResult = async (interview, result) => {
		await api.put(`/interviews/${interview._id}`, { ...interview, student: interview.student._id, company: interview.company._id, result });
		fetchInterviews();
	};

	if (loading) return <div>Loading interviews...</div>;
	if (error) return <div className="text-red-600">{error}</div>;

	return (
		<div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
			<table className="w-full text-sm">
				<thead className="bg-gray-100 text-gray-700">
					<tr>
						<th className="text-left p-3">Student</th>
						<th className="text-left p-3">Company</th>
						<th className="text-left p-3">Slot</th>
						<th className="text-left p-3">Result</th>
						<th className="p-3">Actions</th>
					</tr>
				</thead>
				<tbody>
					{interviews.map((i) => (
						<tr key={i._id} className="border-t">
							<td className="p-3">{i.student?.name}</td>
							<td className="p-3">{i.company?.name} - {i.company?.role}</td>
							<td className="p-3">{new Date(i.slotTime).toLocaleString()}</td>
							<td className="p-3">
								<select value={i.result} onChange={(e) => onChangeResult(i, e.target.value)} className="input">
									<option>Pending</option>
									<option>Selected</option>
									<option>Rejected</option>
								</select>
							</td>
							<td className="p-3 text-right">
								<button className="btn-danger" onClick={() => onDelete(i._id)}>Delete</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}


