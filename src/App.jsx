import './App.css';
import React from 'react';

function EmployeeAward({ years }) {
  return (
    <span>
      {years >= 5 ? 'Eligible for Long Service Award' : 'Not Eligible'}
    </span>
  );
}

function App() {
  const employees = [
    { name: 'Alice Tan', years: 2 },
    { name: 'Ben Wong', years: 6 },
    { name: 'Chloe Lim', years: 10 },
    { name: 'Danial Lee', years: 4 },
  ];

  return (
    <>
      <h1>Employee Awards</h1>
      <ul>
        {employees.map((employee, index) => (
          <li key={index}>
            {employee.name}, {employee.years} years —{' '}
            <EmployeeAward years={employee.years} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
