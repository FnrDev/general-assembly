import { useEffect, useState } from 'react'
import { getPetById, updatePet } from '../services/petService'
import { useParams, useNavigate } from 'react-router'

function EditPetPage() {
  const [formData, setFormData] = useState({
    name: "",
    age: 0,
    breed: ""
  })
  const { id } = useParams()
  const navigate = useNavigate()

  async function loadPetDetails() {
    const updated = await getPetById(id)
    setFormData(updated)
  }

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await updatePet(id, formData)
    navigate(`/pets/${id}`)
  }

  useEffect(() => {
    loadPetDetails()
  }, [])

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

export default EditPetPage