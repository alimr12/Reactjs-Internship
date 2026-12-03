
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Employees from './components/Employees';
import Attendance from './components/Attendance';
import EmployeeProfile from './components/EmployeeProfile';

const initialEmployees = [
  { id: 1, name: 'Ali Abbas', email: 'ali@gmail.com', position: 'Manager', department: 'Management', status: 'Present' },
  { id: 2, name: 'Ahmed Khan', email: 'ahmed@gmail.com', position: 'Developer', department: 'IT', status: 'Present' },
  { id: 3, name: 'Sara Ahmed', email: 'sara@gmail.com', position: 'Designer', department: 'Design', status: 'Absent' },
  { id: 4, name: 'Usman Ali', email: 'usman@gmail.com', position: 'Accountant', department: 'Finance', status: 'Present' }
];

function App() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem('employees');
    return savedEmployees ? JSON.parse(savedEmployees) : initialEmployees;
  });

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (employee) => {
    setEmployees((previous) => [...previous, { ...employee, id: Date.now(), status: 'Absent' }]);
  };

  const updateEmployee = (updatedEmployee) => {
    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === updatedEmployee.id ? updatedEmployee : employee
      )
    );
  };

  const deleteEmployee = (id) => {
    setEmployees((previous) =>
      previous.filter((employee) => employee.id !== id)
    );
  };

  const updateAttendance = (id, status) => {
    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === id ? { ...employee, status } : employee
      )
    );
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Navbar />

        <main className="max-w-7xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<Dashboard employees={employees} />} />
            <Route
              path="/employees"
              element={
                <Employees
                  employees={employees}
                  addEmployee={addEmployee}
                  updateEmployee={updateEmployee}
                  deleteEmployee={deleteEmployee}
                />
              }
            />
            <Route
              path="/attendance"
              element={
                <Attendance
                  employees={employees}
                  updateAttendance={updateAttendance}
                />
              }
            />
            <Route
              path="/employees/:id"
              element={<EmployeeProfile employees={employees} />}
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
