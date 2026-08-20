import Navbar from "./components/Navbar"
import Greeting from "./components/Greeting"

function App() {

  function handleClick() {
    console.log('H1 has been clicked')
  }

  return (
    <>
      <Navbar />
      <h1 onClick={handleClick}>First react application</h1>
      <Greeting name='Ahmed' city='Jeddah' />
      <Greeting name='Omar' city='Manama' />
      <Greeting name='Ali' city='Manama2' />
    </>
  )
}

export default App