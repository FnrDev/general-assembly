import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user} = useAuth()
  return (
    <nav>
      {user 
      ? 
      (<>
      <button onClick={logout}>Sign Out</button>
      {user.user.role === "admin" && <Link to={'/admin'}>Admin Panel</Link>}
      </>) : 
      (<>
        <Link to='/sign-up'>Sign Up</Link>
        <Link to='/sign-up'>Sign In</Link>
      </>)}
    </nav>
  )
}

export default Navbar