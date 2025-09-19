import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebaseConfig';
import { collection, query, where, getDocs } from 'firebase/firestore';

export default function Login(){
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const q = query(collection(db,'admins'), where('username','==',username), where('password','==',password));
      const snap = await getDocs(q);
      if(!snap.empty){
        // success
        localStorage.setItem('adminLoggedIn','true');
        navigate('/dashboard');
      } else {
        setError('username / password is wrong');
      }
    } catch(err){
      console.error(err);
      setError('Error logging in');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card p-4 shadow-sm">
            <h3 className="mb-3">Admin Login</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label>Username</label>
                <input className="form-control" value={username} onChange={e=>setUsername(e.target.value)}/>
              </div>
              <div className="mb-3">
                <label>Password</label>
                <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)}/>
              </div>
              <button className="btn btn-primary w-100">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
