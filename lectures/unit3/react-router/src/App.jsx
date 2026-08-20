import { Route, Routes } from 'react-router'
import './App.css'
import Homepage from  './pages/Homepage'
import AllStudentPage from './pages/AllStudentPage'
import CreateStudentPage from './pages/CreateStudentPage'
import Navbar from '../components/Navbar'
import StudentDetailsPage from './pages/StudentDetailsPage'

function App() {

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/students' element={<AllStudentPage />} />
        <Route path='/students/create' element={<CreateStudentPage />} />
        <Route path='/students/:studentId' element={<StudentDetailsPage />} />
      </Routes>
    </div>
  )
}

export default App
