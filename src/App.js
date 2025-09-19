import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Projects from './components/Projects';
import Employees from './components/Employees';
import AssignProject from './components/AssignProject';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/employees" element={<Employees/>}/>
        <Route path="/assign" element={<AssignProject/>}/>
        <Route path="/" element={<Navigate to="/login" replace/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
