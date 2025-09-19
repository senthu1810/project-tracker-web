import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar(){
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg bg-primary mb-3">
      <div className="container">
        <Link className="navbar-brand text-white" to="/dashboard">
          Defect Tracker System
        </Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/dashboard">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/projects">Projects</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/employees">Employees</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/assign">Assign Project</Link>
            </li>
          </ul>
          <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}
