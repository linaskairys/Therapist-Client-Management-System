import React from 'react';
import { useState, useEffect } from 'react';
const API = 'http://localhost:5000/api/sessions';

export default function Sessions() {
  const [sessions, setSessions] = useState([]);
  const [form, setForm] = useState({
    therapist_id: '',
    client_id: '',
    notes: '',
    date: '',
    length: ''
  });

  const fetchData = () => {
    fetch(API).then(res => res.json()).then(setSessions);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm({ therapist_id: '', client_id: '', notes: '', date: '', length: '' });
    fetchData();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchData();
  };

  return (
    <div>
      <h2>Sessions</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(form).map(key => (
          <input
            key={key}
            placeholder={key}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            required
          />
        ))}
        <button type="submit">Add</button>
      </form>
      <ul>
        {sessions.map(s => (
          <li key={s.id}>
            Therapist #{s.therapist_id}, Client #{s.client_id} — {s.date}, {s.length} mins
            <button onClick={() => handleDelete(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
