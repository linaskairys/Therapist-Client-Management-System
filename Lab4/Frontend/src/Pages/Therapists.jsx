import React from 'react';
import { useState, useEffect } from 'react';
const API = 'http://localhost:5000/api/therapists';

export default function Therapists() {
  const [therapists, setTherapists] = useState([]);
  const [form, setForm] = useState({
    title: '',
    name: '',
    email: '',
    location: '',
    years: '',
    availability: ''
  });

  const fetchData = () => {
    fetch(API).then(res => res.json()).then(setTherapists);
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
    setForm({ title: '', name: '', email: '', location: '', years: '', availability: '' });
    fetchData();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchData();
  };

  return (
    <div>
      <h2>Therapists</h2>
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
        {therapists.map(t => (
          <li key={t.id}>
            {t.name} ({t.email}) — {t.availability}
            <button onClick={() => handleDelete(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
