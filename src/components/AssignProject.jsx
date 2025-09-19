import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import { db } from '../firebaseConfig';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';

const ROLES = ["Senior Developer","Junior Developer","Tester","Team Leader","Manager"];

export default function AssignProject(){
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [form,setForm]=useState({ projectId:'', employeeId:'', role:ROLES[0] });
  const [showModal, setShowModal] = useState(false); // 👈 Modal control state

  useEffect(()=>{
    const load = async ()=>{
      const p = await getDocs(collection(db,'projects'));
      setProjects(p.docs.map(d=>d.data()));
      const e = await getDocs(collection(db,'employees'));
      setEmployees(e.docs.map(d=>d.data()));
      const a = await getDocs(collection(db,'assignments'));
      setAssignments(a.docs.map(d=>({ docId:d.id, ...d.data() })));
    };
    load();
  },[]);

  const handleAssign = async (e)=>{
    e.preventDefault();
    if(!form.projectId || !form.employeeId) return alert('Select both');
    await addDoc(collection(db,'assignments'), { projectId: form.projectId, employeeId: form.employeeId, role: form.role, assignedAt: new Date() });
    setShowModal(false); // 👈 Close modal after assign
    window.location.reload();
  };

  const handleDelete = async (docId)=>{
    if(!window.confirm('Delete assignment?')) return;
    await deleteDoc(doc(db,'assignments',docId));
    window.location.reload();
  };

  return (
    <>
      <Navbar/>
      <div className="container mt-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Assign Project</h3>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            Assign Project
          </button>
        </div>

        <table className="table table-striped">
          <thead><tr><th>Project ID</th><th>Employee ID</th><th>Role</th><th>Actions</th></tr></thead>
          <tbody>
            {assignments.map(a=>(
              <tr key={a.docId}>
                <td>{a.projectId}</td>
                <td>{a.employeeId}</td>
                <td>{a.role}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(a.docId)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ✅ Conditionally Render Modal */}
        {showModal && (
          <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <form onSubmit={handleAssign}>
                  <div className="modal-header">
                    <h5>Assign Project</h5>
                    <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                  </div>
                  <div className="modal-body">
                    <div className="mb-2">
                      <label>Project</label>
                      <select className="form-select" value={form.projectId} onChange={e=>setForm({...form,projectId:e.target.value})}>
                        <option value="">Select</option>
                        {projects.map(p=> <option key={p.id} value={p.id}>{p.id} - {p.name}</option>)}
                      </select>
                    </div>
                    <div className="mb-2">
                      <label>Employee</label>
                      <select className="form-select" value={form.employeeId} onChange={e=>setForm({...form,employeeId:e.target.value})}>
                        <option value="">Select</option>
                        {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.id} - {emp.name}</option>)}
                      </select>
                    </div>
                    <div className="mb-2">
                      <label>Role</label>
                      <select className="form-select" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
                        {ROLES.map(r=> <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button className="btn btn-secondary" type="button" onClick={() => setShowModal(false)}>Cancel</button>
                    <button className="btn btn-primary" type="submit">Assign</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
