
import React from 'react';

function Dashboard({ employees }) {
  const present = employees.filter(
    (employee) => employee.status === 'Present'
  ).length;

  const absent = employees.length - present;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-gray-600 mt-2">
        Welcome to the Office Management Portal.
      </p>

      <div className="grid grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-gray-500">Total Employees</h2>
          <p className="text-3xl font-bold mt-2">{employees.length}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-gray-500">Present Today</h2>
          <p className="text-3xl font-bold mt-2">{present}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-gray-500">Absent Today</h2>
          <p className="text-3xl font-bold mt-2">{absent}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
