
import React from 'react';

function Attendance({ employees, updateAttendance }) {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Attendance</h1>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-4">Employee</th>
              <th className="p-4">Department</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee, index) => (
              <tr key={index} className="border-t">
                <td className="p-4">{employee.name}</td>
                <td className="p-4">{employee.department}</td>
                <td className="p-4">{employee.status}</td>
                <td className="p-4">
                  <button
                    onClick={() => updateAttendance(index, 'Present')}
                    className="bg-green-600 text-white px-3 py-2 rounded mr-2"
                  >
                    Present
                  </button>

                  <button
                    onClick={() => updateAttendance(index, 'Absent')}
                    className="bg-red-500 text-white px-3 py-2 rounded"
                  >
                    Absent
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

export default Attendance;
