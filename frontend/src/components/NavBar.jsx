import { NavLink, useNavigate } from 'react-router-dom';
import { getToken, clearToken } from '../auth';

export default function NavBar() {
	const linkBase = 'px-3 py-2 rounded-md text-sm font-medium';
	const navigate = useNavigate();
	const token = getToken();
	const logout = () => {
		clearToken();
		navigate('/');
	};
	return (
		<nav className="bg-white border-b border-gray-200">
			<div className="container flex items-center justify-between h-14">
				<NavLink to="/" className="text-lg font-semibold">Placement Cell</NavLink>
				<div className="flex gap-2 items-center">
					<NavLink
						to="/students"
						className={({ isActive }) => `${linkBase} ${isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
					>
						Students
					</NavLink>
					<NavLink
						to="/companies"
						className={({ isActive }) => `${linkBase} ${isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
					>
						Companies
					</NavLink>
					<NavLink
						to="/interviews"
						className={({ isActive }) => `${linkBase} ${isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
					>
						Interviews
					</NavLink>
					{token ? (
						<button className="btn" onClick={logout}>Logout</button>
					) : (
						<>
							<NavLink to="/login" className={linkBase}>Login</NavLink>
							<NavLink to="/register" className={linkBase}>Register</NavLink>
						</>
					)}
				</div>
			</div>
		</nav>
	);
}
