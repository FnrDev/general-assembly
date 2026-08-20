import React from 'react'
import { Link } from 'react-router'

function Navbar() {
  return (
    <nav>
        <Link to={'/'}>Homepage</Link>
        <Link to={'/pets'}>Pets</Link>
    </nav>
  )
}

export default Navbar