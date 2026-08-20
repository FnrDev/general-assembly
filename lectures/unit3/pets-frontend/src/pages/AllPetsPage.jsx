import { useEffect, useState } from "react"
import { getAllPets } from "../services/petService"
import { Link } from 'react-router'

function AllPetsPage() {
  const [pets, setPets] = useState([])

  async function loadPets() {
    try {
      const pets = await getAllPets()
      setPets(pets)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    loadPets()
  }, [])

  return (
    <div>
      <h1>All Pets</h1>

      {pets.map(pet => (
        <div key={pet._id}>
          <p>{pet.name}</p>
          <Link to={`/pets/${pet._id}`}>Details</Link>
        </div>
      ))}
    </div>
  )
}

export default AllPetsPage