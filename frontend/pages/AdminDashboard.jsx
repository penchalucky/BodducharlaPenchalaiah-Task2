import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getAssignments, createAssignment } from '../utils/api';

export default function AdminDashboard() {
  const { token, user } = useContext(AuthContext);
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', due_date: '', onedrive_link: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      if (!token) return;
      const data = await getAssignments(token);
      setAssignments(data.assignments || []);
    };
    fetch();
  }, [token]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const data = await createAssignment(form, token);
    if (data.assignment) {
      alert('Assignment created!');
      setForm({ title: '', description: '', due_date: '', onedrive_link: '' });
      const updated = await getAssignments(token);
      setAssignments(updated.assignments || []);
    } else alert(data.error || 'Failed to create assignment');
    setLoading(false);
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Admin Dashboard</h2>
      <p>Welcome, {user.name}!</p>

      <form className="mt-4 space-y-2" onSubmit={handleSubmit}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="w-full p-2 border" required />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full p-2 border" />
        <input name="due_date" type="date" value={form.due_date} onChange={handleChange} className="w-full p-2 border" required />
        <input name="onedrive_link" value={form.onedrive_link} onChange={handleChange} placeholder="OneDrive Link" className="w-full p-2 border" />
        <button type="submit" disabled={loading} className="px-4 py-2 bg-green-600 text-white rounded">{loading ? 'Creating...' : 'Create Assignment'}</button>
      </form>

      <div className="mt-6">
        <h3 className="font-semibold">Assignments</h3>
        <ul>{assignments.map(a => <li key={a.assignment_id}>{a.title} - Due: {a.due_date} - <a href={a.onedrive_link} target="_blank">Link</a></li>)}</ul>
      </div>
    </div>
  );
}
