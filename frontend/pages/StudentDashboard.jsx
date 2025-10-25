import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getAssignments, getGroupByUser, getSubmissions } from '../utils/api';

export default function StudentDashboard() {
  const { token, user } = useContext(AuthContext);
  const [assignments, setAssignments] = useState([]);
  const [groups, setGroups] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => { const fetch = async () => { const data = await getAssignments(token); setAssignments(data.assignments || []); }; fetch(); }, [token]);
  useEffect(() => { const fetch = async () => { const data = await getGroupByUser(user.user_id, token); setGroups(data.group ? [data.group] : []); }; fetch(); }, [token, user.user_id]);
  useEffect(() => { const fetch = async () => { const data = await getSubmissions(token); setSubmissions(data.submissions || []); }; fetch(); }, [token]);

  return (
    <div>
      <h2 className="text-xl font-bold">Student Dashboard</h2>
      <p>Welcome, {user.name}!</p>

      <div className="mt-4">
        <h3 className="font-semibold">Assignments</h3>
        <ul>{assignments.length ? assignments.map(a => <li key={a.assignment_id}>{a.title} - Due: {a.due_date} - <a href={a.onedrive_link} target="_blank">Link</a></li>) : <li>No assignments available.</li>}</ul>
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">Groups</h3>
        <ul>{groups.length ? groups.map(g => <li key={g.group_id}>{g.name}</li>) : <li>No groups yet.</li>}</ul>
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">Submissions</h3>
        <ul>{submissions.length ? submissions.map(s => <li key={s.submission_id}>Assignment: {s.assignment_id}, Group: {s.group_id}, Confirmed: {s.confirmed ? 'Yes' : 'No'}</li>) : <li>No submissions yet.</li>}</ul>
      </div>
    </div>
  );
}
