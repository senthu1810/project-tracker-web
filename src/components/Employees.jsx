import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import { db } from '../firebaseConfig';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import emailjs from 'emailjs-com';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ id: '', name: '', email: '', phone: '' });
  const [editing, setEditing] = useState(null);
  const [generating, setGenerating] = useState(false); // ⬅ Spinner state

  const fetch = async () => {
    const snap = await getDocs(collection(db, 'employees'));
    setEmployees(snap.docs.map(d => ({ docId: d.id, ...d.data() })));
  };

  useEffect(() => {
    fetch();
  }, []);

  const generateCode = () => Math.floor(1000 + Math.random() * 9000).toString();

  const handleSendCode = async () => {
    if (!form.email) return alert('Enter email to send code');
    const code = generateCode();
    try {
      if (editing) {
        await updateDoc(doc(db, 'employees', editing.docId), {
          id: form.id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          codeSent: code
        });
      } else {
        await addDoc(collection(db, 'employees'), {
          id: form.id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          codeSent: code
        });
      }

      const templateParams = {
        to_email: form.email,
        to_name: form.name,
        code: code
      };

      // Replace these with your actual EmailJS credentials
      await emailjs.send('service_d2smxoi', 'template_e8yf3td', templateParams, 'Tv4SSxEpY-mcXgf-4');

      alert('Code sent to email');
      setShowForm(false);
      fetch();
    } catch (err) {
      console.error(err);
      alert('Error sending code');
    }
  };

  const handleDelete = async (docId) => {
    if (!window.confirm('Delete employee?')) return;
    await deleteDoc(doc(db, 'employees', docId));
    fetch();
  };

  const openAdd = () => {
    setForm({ id: '', name: '', email: '', phone: '' });
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (e) => {
    setForm({ id: e.id, name: e.name, email: e.email, phone: e.phone });
    setEditing(e);
    setShowForm(true);
  };

  return (
    <>
      <Navbar />
      <div className="container mt-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Employees</h3>
          <button className="btn btn-primary" onClick={openAdd}>Add Employee</button>
        </div>

        <table className="table table-striped">
          <thead>
            <tr>
              <th>Employee ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.docId}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>
                  <button className="btn btn-sm btn-info me-2" onClick={() => openEdit(emp)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(emp.docId)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {showForm && (
          <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5>{editing ? 'Edit' : 'Add'} Employee</h5>
                  <button className="btn-close" onClick={() => setShowForm(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-2">
                    <label>Employee ID</label>
                    <input className="form-control" value={form.id} onChange={e => setForm({ ...form, id: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label>Name</label>
                    <input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label>Email</label>
                    <input className="form-control" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label>Phone</label>
                    <input className="form-control" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>

                  <div className="d-flex flex-column flex-md-row justify-content-between mt-3">
                    <div>
                      <button
                        className="btn btn-secondary me-2"
                        onClick={() => {
                          setGenerating(true);
                          const code = generateCode();
                          setForm({ ...form, codeTemp: code });
                          setTimeout(() => setGenerating(false), 1500); // simulate delay
                        }}
                      >
                        {generating ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Generating...
                          </>
                        ) : (
                          'Generate Code'
                        )}
                      </button>
                    </div>

                    <button
                      className="btn btn-success mt-2 mt-md-0"
                      onClick={handleSendCode}
                      disabled={generating}
                    >
                      Send Code & Save
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
