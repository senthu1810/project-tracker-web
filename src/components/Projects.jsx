import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import { db } from '../firebaseConfig';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';

export default function Projects(){
  const [projects,setProjects]=useState([]);
  const [showForm,setShowForm]=useState(false);
  const [editing,setEditing]=useState(null);
  const [form,setForm]=useState({ id:'', name:'', description:'', duration:'' });

  const fetch = async ()=> {
    const snap = await getDocs(collection(db,'projects'));
    setProjects(snap.docs.map(d=>({ docId:d.id, ...d.data() })));
  };

  useEffect(()=>{ fetch(); },[]);

  const openAdd = ()=>{ setForm({id:'',name:'',description:'',duration:''}); setEditing(null); setShowForm(true); }
  const openEdit = (p)=>{ setForm({ id:p.id, name:p.name, description:p.description, duration:p.duration }); setEditing(p); setShowForm(true); }

  const handleSubmit = async (e)=>{
    e.preventDefault();
    if(!form.id || !form.name) return alert('Please fill required fields');
    try{
      if(editing){
        // update doc where docId == editing.docId
        await updateDoc(doc(db,'projects', editing.docId), { id:form.id, name:form.name, description:form.description, duration:form.duration });
        setShowForm(false);
      } else {
        await addDoc(collection(db,'projects'), { id:form.id, name:form.name, description:form.description, duration:form.duration, createdAt: new Date() });
        setShowForm(false);
      }
      fetch();
    }catch(err){ console.error(err); alert('Error saving'); }
  };

  const handleDelete = async (docId)=>{
    if(!window.confirm('Delete project?')) return;
    await deleteDoc(doc(db,'projects',docId));
    fetch();
  };

  return (
    <>
      <Navbar/>
      <div className="container mt-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Projects</h3>
          <button className="btn btn-primary" onClick={openAdd}>Add Project</button>
        </div>

        <table className="table table-striped">
          <thead><tr><th>Project ID</th><th>Name</th><th>Duration</th><th>Actions</th></tr></thead>
          <tbody>
            {projects.map(p=>(
              <tr key={p.docId}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.duration}</td>
                <td>
                  <button className="btn btn-sm btn-info me-2" onClick={()=>openEdit(p)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(p.docId)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Modal (Bootstrap simple) */}
        {showForm && (
          <div className="modal d-block" tabIndex="-1"><div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">{editing ? 'Edit Project' : 'Add Project'}</h5>
                  <button type="button" className="btn-close" onClick={()=>setShowForm(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-2"><label>Project ID</label><input className="form-control" value={form.id} onChange={e=>setForm({...form,id:e.target.value})} required/></div>
                  <div className="mb-2"><label>Project Name</label><input className="form-control" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></div>
                  <div className="mb-2"><label>Description</label><textarea className="form-control" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}></textarea></div>
                  <div className="mb-2"><label>Duration</label><input className="form-control" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})}/></div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={()=>setShowForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add'}</button>
                </div>
              </form>
            </div>
          </div></div>
        )}
      </div>
    </>
  );
}
