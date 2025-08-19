
import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css';

const Navbar = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg  bg-dark ">
    <div className="container-fluid">
    
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link to="/create" className="navbar-brand ">Create</Link>
        </li>
        <li className="nav-item">
          <Link to="/all" className="navbar-brand ">Read</Link>
        </li>
        <li className="nav-item">
          <Link to="/update" className="navbar-brand ">Update</Link>
        </li>
        
      </ul>
    </div>
  </div>
</nav>
</div>
  )
}

export default Navbar
