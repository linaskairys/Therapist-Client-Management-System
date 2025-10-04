import React from 'react';
import { useState, useEffect } from 'react';
const API = 'http://localhost:5000/api/clients';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    regularity: ''
  });

  const fetchData = () => {
    fetch(API).then(res => res.json()).then(setClients);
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
    setForm({ name: '', email: '', phone: '', regularity: '' });
    fetchData();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchData();
  };

  return (
    <div>
      <h2>Clients</h2>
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
        {clients.map(c => (
          <li key={c.id}>
            {c.name} ({c.email}) — {c.regularity}
            <button onClick={() => handleDelete(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
