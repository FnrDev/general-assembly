import { useEffect } from 'react'
import { useState } from 'react'
import { Link } from 'react-router'
import { index } from '../services/studentService'

function AllStudentPage() {
  const [students, setStudents] = useState([])

  async function getAllStudents() {
    try {
      const resposne = await index()
      setStudents(resposne)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getAllStudents()
  }, [])
  return (
    <div>
        <h1>All Students</h1>

        {students.length === 0 && <p>Loading...</p>}
        {students.map(student => (
          <div key={student._id}>
            <p>{student.name}</p>
            <Link to={`/students/${student._id}`}>See details</Link>
          </div>
        ))}
    </div>
  )
}

export default AllStudentPage