import { Routes, Route, Navigate } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import StudentsPage from './pages/StudentsPage.jsx';
import CompaniesPage from './pages/CompaniesPage.jsx';
import InterviewsPage from './pages/InterviewsPage.jsx';

export default function App() {
	return (
		<div>
			<NavBar />
			<main className="container py-6">
				<Routes>
					<Route path="/" element={<LandingPage />} />
					<Route path="/login" element={<LoginPage />} />
					<Route path="/register" element={<RegisterPage />} />
					<Route path="/students" element={<PrivateRoute><StudentsPage /></PrivateRoute>} />
					<Route path="/companies" element={<PrivateRoute><CompaniesPage /></PrivateRoute>} />
					<Route path="/interviews" element={<PrivateRoute><InterviewsPage /></PrivateRoute>} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</main>
		</div>
	);
}
