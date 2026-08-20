import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router'

function CreateStudentPage() {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    course: ''
  })
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()

    await axios.post(`${import.meta.env.VITE_BACKEND_BASE_API}/students`, formData)
    navigate('/students')
  }

  function handleOnChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  return (
    <div>
        <h1>Create Student inside</h1>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input onChange={handleOnChange} type="text" name='name' />

          <label htmlFor="">City</label>
          <input onChange={handleOnChange} type="text" name='city' />
          
          <label htmlFor="course">Course</label>
          <input onChange={handleOnChange} type="text" name='course' />

          <button>Create</button>
        </form>
    </div>
  )
}

export default CreateStudentPage