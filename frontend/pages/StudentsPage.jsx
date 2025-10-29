import { useState } from 'react';
import StudentForm from '../components/StudentForm.jsx';
import StudentList from '../components/StudentList.jsx';

export default function StudentsPage() {
	const [refresh, setRefresh] = useState(0);
	return (
		<div className="space-y-4">
			<StudentForm onCreated={() => setRefresh((r) => r + 1)} />
			<StudentList refreshSignal={refresh} />
		</div>
	);
}


