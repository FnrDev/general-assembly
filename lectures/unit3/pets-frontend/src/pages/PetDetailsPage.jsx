import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getPetById, deletePetById } from '../services/petService'
import { useNavigate } from 'react-router'

function PetDetailsPage() {
  const [pet, setPet] = useState(null)
  const { id } = useParams()
  const navigate = useNavigate()

  async function loadPet() {
    try {
      const pet = await getPetById(id)
      setPet(pet)
    } catch (error) {
      console.log(error)
    }
  }

  async function handleDelete() {
    await deletePetById(id)
    navigate('/pets')
  }

  useEffect(() => {
    loadPet()
  }, [])

  return (
    <div>
      {pet ? (
       <>
          <p>Name: {pet.name}</p>
          <p>Age: {pet.age}</p>
          <p>Breed: {pet.breed}</p>
          <button onClick={handleDelete}>Delete pet</button>
          <button onClick={() => navigate(`/pets/${pet._id}/edit`)}>Edit pet</button>
       </>
      ) : <p>Loading ...</p>}
    </div>
  )
}

export default PetDetailsPage