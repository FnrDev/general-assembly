import React, { useState } from "react";
import { createPet } from "../services/petService";
import { useNavigate } from 'react-router'

function CreatePetPage() {
  const [formData, setFormData] = useState({
    name: "",
    age: 0,
    breed: ""
  })
  const navigate = useNavigate()

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await createPet(formData)
    navigate('/pets')
  }

  return (
    <div>
      <h1>Create new Pet</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name: </label>
        <input onChange={handleChange} type="text" name="name" value={formData.name} />

        <label htmlFor="age">Age: </label>
        <input onChange={handleChange} type="number" name="age" value={formData.age} />

        <label htmlFor="breed">Breed: </label>
        <input onChange={handleChange} type="text" name="breed" value={formData.breed} />

        <button>Submit</button>
      </form>
    </div>
  )
}

export default CreatePetPage;
