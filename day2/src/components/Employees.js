
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Employees({ employees, addEmployee, updateEmployee, deleteEmployee }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    position: '',
    department: ''
  });

  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() ||
        !form.position.trim() || !form.department.trim()) {
      alert('Please fill all fields');
      return;
    }

    if (editingId) {
      const oldEmployee = employees.find(
        (employee) => employee.id === editingId
      );

      updateEmployee({
        ...oldEmployee,
        ...form
      });

      setEditingId(null);
    } else {
      addEmployee(form);
    }

    setForm({
      name: '',
      email: '',
      position: '',
      department: ''
    });
  };

  const editEmployee = (employee) => {
    setForm({
      name: employee.name,
      email: employee.email,
      position: employee.position,
      department: employee.department
    });

    setEditingId(employee.id);
  };

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()) ||
    employee.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Employees</h1>
        <p className="text-gray-500 mt-2">Manage your office employees.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-xl font-bold mb-5">
          {editingId ? 'Edit Employee' : 'Add New Employee'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Employee Name"
            className="border rounded-lg p-3"
          />

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="border rounded-lg p-3"
          />

          <input
            name="position"
            value={form.position}
            onChange={handleChange}
            placeholder="Position"
            className="border rounded-lg p-3"
          />

          <input
            name="department"
            value={form.department}
            onChange={handleChange}
            placeholder="Department"
            className="border rounded-lg p-3"
          />
        </div>

        <input
          type="submit"
          value={editingId ? 'Update Employee' : 'Add Employee'}
          className="mt-5 bg-blue-700 text-white px-6 py-3 rounded-lg cursor-pointer"
        />

        {editingId && (
          <a
            href="/employees"
            onClick={(e) => {
              e.preventDefault();
              setEditingId(null);
              setForm({ name: '', email: '', position: '', department: '' });
            }}
            className="ml-4 text-gray-500"
          >
            Cancel
          </a>
        )}
      </form>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-5">
          <h2 className="text-xl font-bold">Employee Directory</h2>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or department"
            className="border rounded-lg p-3 md:w-80"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Position</th>
                <th className="p-4">Department</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="border-b">
                  <td className="p-4">
                    <Link to={`/employees/${employee.id}`} className="font-semibold text-blue-700">
                      {employee.name}
                    </Link>
                  </td>
                  <td className="p-4">{employee.position}</td>
                  <td className="p-4">{employee.department}</td>
                  <td className="p-4">{employee.status}</td>
                  <td className="p-4">
                    <div className="flex gap-3">
                      <a
                        href="/employees"
                        onClick={(e) => {
                          e.preventDefault();
                          editEmployee(employee);
                        }}
                        className="text-blue-700"
                      >
                        Edit
                      </a>

                      <a
                        href="/employees"
                        onClick={(e) => {
                          e.preventDefault();
                          deleteEmployee(employee.id);
                        }}
                        className="text-red-600"
                      >
                        Delete
                      </a>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-500">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Employees;
