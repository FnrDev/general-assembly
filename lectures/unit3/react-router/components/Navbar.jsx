import { Link } from 'react-router'

function Navbar() {
  return (
    <div className='nav-container'>
        <Link to='/'>Home page</Link>
        <Link to='/students'>All Students</Link>
        <Link to='/students/create'>Create Student</Link>
    </div>
  )
}

export default Navbar