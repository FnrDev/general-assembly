// src/App.jsx

import { useState } from 'react';
import './App.css'

const App = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: ""
  })
  const [allStudents, setAllStudents] = useState([
    {
      firstName: 'Ammar',
      lastName: 'Ali'
    }
  ])

  function handleSubmit(event) {
    event.preventDefault();
    const newStudent = { firstName: formData.firstName, lastName: formData.lastName }
    setAllStudents([...allStudents, newStudent])
    setFormData({ firstName: "", lastName: "" })
  }

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  return (
    <>
      <h1>Forms Lesson</h1>

      <form onSubmit={handleSubmit}>
          <label htmlFor="firstName">First name</label>
          <input value={formData.firstName} name='firstName' onChange={handleChange} type="text" id='firstName' />

          <label htmlFor="lastName">Last Name</label>
          <input value={formData.lastName} name='lastName' type="text" id='lastName' onChange={handleChange} />

        <button>Submit</button>
      </form>

      <h2>All students</h2>
      {allStudents.map(student => (
        <div>
          <p>{student.firstName} {student.lastName}</p>
        </div>
      ))}
    </>
  );
};

export default App;
