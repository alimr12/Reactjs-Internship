
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Employees from './components/Employees';
import Attendance from './components/Attendance';

function App() {
  const [employees, setEmployees] = useState([
    { name: 'Ali Abbas', position: 'Manager', department: 'Management', status: 'Present' },
    { name: 'Ahmed Khan', position: 'Developer', department: 'IT', status: 'Present' },
    { name: 'Sara Ahmed', position: 'Designer', department: 'Design', status: 'Absent' },
    { name: 'Usman Ali', position: 'Accountant', department: 'Finance', status: 'Present' }
  ]);

  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  const deleteEmployee = (index) => {
    setEmployees(employees.filter((employee, i) => i !== index));
  };

  const updateAttendance = (index, status) => {
    setEmployees(employees.map((employee, i) =>
      i === index ? { ...employee, status } : employee
    ));
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard employees={employees} />} />
        <Route
          path="/employees"
          element={
            <Employees
              employees={employees}
              addEmployee={addEmployee}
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
