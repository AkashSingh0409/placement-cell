import { NavLink } from 'react-router-dom';

export default function NavBar() {
	const linkBase = 'px-3 py-2 rounded-md text-sm font-medium';
	return (
		<nav className="bg-white border-b border-gray-200">
			<div className="container flex items-center justify-between h-14">
				<div className="text-lg font-semibold">Placement Cell</div>
				<div className="flex gap-2">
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
				</div>
			</div>
		</nav>
	);
}


