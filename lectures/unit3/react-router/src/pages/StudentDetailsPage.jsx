import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router'
import { getStudentById } from '../services/studentService'

function StudentDetails() {
  const [student, setStudent] = useState(null)
  const { studentId } = useParams()
  console.log(studentId)

  async function getStudent() {
    try {
      const data = await getStudentById(studentId)
      setStudent(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getStudent()
  }, [])

  return (
    <div>
        <h1>Student Details</h1>

        {student ? (
          <div>
            <p>Name: {student.name}</p>
            <p>City: {student.city}</p>
            <p>Course: {student.course}</p>
          </div>
        ) : <p>Loading...</p>}
    </div>
  )
}

export default StudentDetails