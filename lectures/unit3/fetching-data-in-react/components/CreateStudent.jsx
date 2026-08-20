import { useState } from "react";
import axios from 'axios'

function CreateStudent() {
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    course: "",
  });

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const createdStudent = await axios.post('https://omar-ga-class.onrender.com/students', formData)
    setFormData({ ...formData, createdStudent })
  }

  return (
    <>
      <h2>Create Student</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name: </label>
        <input onChange={handleChange} type="text" name="name" id="name" />

        <label htmlFor="city">City: </label>
        <input onChange={handleChange} type="text" name="city" id="city" />

        <label htmlFor="course">Course: </label>
        <input onChange={handleChange} type="text" name="course" id="course" />

        <button>Create Student</button>
      </form>
    </>
  );
}

export default CreateStudent;
