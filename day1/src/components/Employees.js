
import React, { useState } from 'react';

function Employees({ employees, addEmployee, deleteEmployee }) {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [department, setDepartment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !position.trim() || !department.trim()) {
      alert('Please fill all fields');
      return;
    }

    addEmployee({
      name,
      position,
      department,
      status: 'Absent'
    });

    setName('');
    setPosition('');
    setDepartment('');
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Employees</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-8">
        <h2 className="text-xl font-bold mb-4">Add New Employee</h2>

        <div className="flex gap-4">
          <input
            className="border p-3 rounded w-full"
            placeholder="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="border p-3 rounded w-full"
            placeholder="Position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
          />

          <input
            className="border p-3 rounded w-full"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />

          <button className="bg-blue-600 text-white px-6 rounded">
            Add
          </button>
        </div>
      </form>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Position</th>
              <th className="p-4">Department</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee, index) => (
              <tr key={index} className="border-t">
                <td className="p-4">{employee.name}</td>
                <td className="p-4">{employee.position}</td>
                <td className="p-4">{employee.department}</td>
                <td className="p-4">
                  <button
                    onClick={() => deleteEmployee(index)}
                    className="bg-red-500 text-white px-3 py-2 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Employees;
