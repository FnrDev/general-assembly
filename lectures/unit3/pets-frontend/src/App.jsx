import PetDetailsPage from "./pages/PetDetailsPage"
import AllPetsPage from "./pages/AllPetsPage"
import CreatePetPage from "./pages/CreatePetPage"
import EditPetPage from "./pages/EditPetPage"
import { Routes, Route } from 'react-router'
import Homepage from "./pages/Homepage"
import Navbar from "./components/Navbar"

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/pets" element={<AllPetsPage />} />
        <Route path="/pets/:id" element={<PetDetailsPage />} />
        <Route path="/pets/create" element={<CreatePetPage />} />
        <Route path="/pets/:id/edit" element={<EditPetPage />} />
      </Routes>
    </>
  )
}

export default App
