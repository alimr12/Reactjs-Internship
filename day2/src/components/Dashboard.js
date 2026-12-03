
import React, { useState } from 'react';

function Dashboard({ employees }) {
  const [count, setCount] = useState(() => 0);

  const present = employees.filter(
    (employee) => employee.status === 'Present'
  ).length;

  const absent = employees.length - present;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-2">Welcome to your Office Management Portal.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-gray-500">Total Employees</p>
          <h2 className="text-4xl font-bold mt-3">{employees.length}</h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-gray-500">Present Today</p>
          <h2 className="text-4xl font-bold text-green-600 mt-3">{present}</h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-gray-500">Absent Today</p>
          <h2 className="text-4xl font-bold text-red-500 mt-3">{absent}</h2>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
        <h2 className="text-xl font-bold">Practice Counter</h2>
        <p className="text-gray-500 mt-2">This counter demonstrates useState.</p>

        <div className="mt-5 flex items-center gap-4">
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="border rounded-lg p-3 w-32 text-center text-xl"
          />
          <p className="text-gray-500">Change the number to update the state.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
        <h2 className="text-xl font-bold mb-4">Recent Employees</h2>

        {employees.slice(-3).map((employee) => (
          <div key={employee.id} className="flex justify-between border-b py-4">
            <div>
              <p className="font-semibold">{employee.name}</p>
              <p className="text-sm text-gray-500">{employee.position}</p>
            </div>
            <span className={employee.status === 'Present' ? 'text-green-600' : 'text-red-500'}>
              {employee.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
