
import React from 'react';
import { useParams, Link } from 'react-router-dom';

function EmployeeProfile({ employees }) {
  const { id } = useParams();

  const employee = employees.find(
    (item) => item.id === Number(id)
  );

  if (!employee) {
    return (
      <div className="bg-white rounded-xl p-8">
        <h1 className="text-2xl font-bold">Employee not found</h1>
        <Link to="/employees" className="text-blue-700 mt-4 inline-block">
          Back to Employees
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-8 max-w-2xl">
      <Link to="/employees" className="text-blue-700">
        Back to Employees
      </Link>

      <h1 className="text-3xl font-bold mt-6 mb-6">Employee Profile</h1>

      <div className="space-y-4">
        <p><strong>Name:</strong> {employee.name}</p>
        <p><strong>Email:</strong> {employee.email}</p>
        <p><strong>Position:</strong> {employee.position}</p>
        <p><strong>Department:</strong> {employee.department}</p>
        <p><strong>Attendance:</strong> {employee.status}</p>
        <p><strong>Employee ID:</strong> {employee.id}</p>
      </div>
    </div>
  );
}

export default EmployeeProfile;
