
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white p-5 flex justify-between">
      <h1 className="text-2xl font-bold">Office Portal</h1>

      <div className="flex gap-6 items-center">
        <Link to="/">Dashboard</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/attendance">Attendance</Link>
      </div>
    </nav>
  );
}

export default Navbar;
