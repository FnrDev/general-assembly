import { useState, useEffect } from "react";
import axios from "axios";
function StudentList() {
  const [students, setStudents] = useState([]);
  // 1. Send request to the API to get all students
  // 2. set the students state to the response from api
  // 3. map through in return and show all students

  console.log("Compoenent Render");
  async function getAllStudents() {
    const response = await axios.get(
      "https://omar-ga-class.onrender.com/students",
    );
    console.log(response.data);
    setStudents(response.data);
  }

  // useEffect() takes 2 arguements
  // 1. the function of what it does (function)
  // 2. dependancy array (array)
  useEffect(() => {
    getAllStudents();
  }, []);

  return (
    <div>
      <h2>Student List</h2>
      {students.length === 0 && <p>Loading...</p>}
      {students.map((oneStudent) => (
        <div key={oneStudent._id}>
          <p>{oneStudent.name}</p>
          <button>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;
