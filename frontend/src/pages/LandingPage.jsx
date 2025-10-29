import { Link } from 'react-router-dom';

export default function LandingPage() {
	return (
		<section className="container py-16">
			<div className="text-center max-w-3xl mx-auto">
				<h1 className="text-4xl font-bold mb-4">Placement Cell Application</h1>
				<p className="text-lg text-gray-600 mb-8">Manage students, companies, and interviews seamlessly with a modern MERN app.</p>
				<div className="flex items-center justify-center gap-3">
					<Link to="/register" className="btn-primary">Get Started</Link>
					<Link to="/login" className="btn">Login</Link>
				</div>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
				<div className="bg-white rounded-lg border p-6">
					<h3 className="font-semibold mb-2">Students</h3>
					<p className="text-gray-600">Track student details, CGPA and placement status.</p>
				</div>
				<div className="bg-white rounded-lg border p-6">
					<h3 className="font-semibold mb-2">Companies</h3>
					<p className="text-gray-600">Maintain visiting companies, roles and packages.</p>
				</div>
				<div className="bg-white rounded-lg border p-6">
					<h3 className="font-semibold mb-2">Interviews</h3>
					<p className="text-gray-600">Schedule interviews and update results in one place.</p>
				</div>
			</div>
		</section>
	);
}


