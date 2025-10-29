import { useState } from 'react';
import InterviewForm from '../components/InterviewForm.jsx';
import InterviewList from '../components/InterviewList.jsx';

export default function InterviewsPage() {
	const [refresh, setRefresh] = useState(0);
	return (
		<div className="space-y-4">
			<InterviewForm onCreated={() => setRefresh((r) => r + 1)} />
			<InterviewList refreshSignal={refresh} />
		</div>
	);
}


