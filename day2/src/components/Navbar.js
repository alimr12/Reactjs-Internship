
import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkStyle = ({ isActive }) =>
    isActive
      ? 'text-blue-700 font-bold border-b-2 border-blue-700 pb-2'
      : 'text-gray-600 hover:text-blue-700 pb-2';

  return (
    <nav className="bg-white shadow px-8 py-5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">
        <h1 className="text-2xl font-bold text-blue-700">
          Office Portal
        </h1>

        <div className="flex gap-7">
          <NavLink to="/" end className={linkStyle}>
            Dashboard
          </NavLink>

          <NavLink to="/employees" className={linkStyle}>
            Employees
          </NavLink>

          <NavLink to="/attendance" className={linkStyle}>
            Attendance
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
