
import React from 'react';

function Attendance({ employees, updateAttendance }) {
  const present = employees.filter(
    (employee) => employee.status === 'Present'
  ).length;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">Attendance</h1>
      <p className="text-gray-500 mt-2 mb-8">Manage employee attendance.</p>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-xl font-bold">Attendance Summary</h2>
        <p className="text-gray-600 mt-3">
          Present: <span className="text-green-600 font-bold">{present}</span>
          {' | '}
          Absent: <span className="text-red-500 font-bold">{employees.length - present}</span>
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Employee</th>
              <th className="p-4">Department</th>
              <th className="p-4">Attendance</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id} className="border-b">
                <td className="p-4 font-semibold">{employee.name}</td>
                <td className="p-4">{employee.department}</td>
                <td className="p-4">
                  <select
                    value={employee.status}
                    onChange={(e) => updateAttendance(employee.id, e.target.value)}
                    className="border rounded-lg p-2"
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;
