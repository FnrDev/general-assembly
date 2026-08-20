import StudentList from "../components/StudentList"
import CreateStudent from "../components/CreateStudent"

function App() {
  return (
    <div>
      <h1>Connecting with API Lesson</h1>

      <CreateStudent />
      <StudentList />
    </div>
  )
}

export default App