import { useState } from 'react';
import CompanyForm from '../components/CompanyForm.jsx';
import CompanyList from '../components/CompanyList.jsx';

export default function CompaniesPage() {
	const [refresh, setRefresh] = useState(0);
	return (
		<div className="space-y-4">
			<CompanyForm onCreated={() => setRefresh((r) => r + 1)} />
			<CompanyList refreshSignal={refresh} />
		</div>
	);
}


