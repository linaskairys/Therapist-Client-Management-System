import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Therapists from './Pages/Therapists.jsx';
import Clients from './Pages/Clients.jsx';
import Sessions from './Pages/Sessions.jsx';
import Login from './Pages/Login.jsx';

function App() {
  return (
    <div>
      <h1>Therapist Client Management System</h1>
      <nav>
        <Link to="/">Login</Link> |{' '}
        <Link to="/therapists">Therapists</Link> |{' '}
        <Link to="/clients">Clients</Link> |{' '}
        <Link to="/sessions">Sessions</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/therapists" element={<Therapists />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/sessions" element={<Sessions />} />
      </Routes>
    </div>
  );
}

export default App;
