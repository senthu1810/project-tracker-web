import React from 'react';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  return (
    <>
      <Navbar/>
      <div className="container">
        <div className="card p-4 shadow-sm">
          <h2>Welcome Admin</h2>
          <p>Use buttons below to manage projects and employees.</p>
          <div className="mt-3">
            <Link to="/projects" className="btn btn-primary me-2">Projects</Link>
            <Link to="/employees" className="btn btn-secondary me-2">Employees</Link>
            <Link to="/assign" className="btn btn-success">Assign Project</Link>
          </div>
        </div>
      </div>
    </>
  );
}
