const db = require('../db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM sessions', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { therapist_id, client_id, notes, date, length } = req.body;
  db.query(
    'INSERT INTO sessions (therapist_id, client_id, notes, date, length) VALUES (?, ?, ?, ?, ?)',
    [therapist_id, client_id, notes, date, length],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { therapist_id, client_id, notes, date, length } = req.body;
  db.query(
    'UPDATE sessions SET therapist_id=?, client_id=?, notes=?, date=?, length=? WHERE id=?',
    [therapist_id, client_id, notes, date, length, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: result.affectedRows });
    }
  );
};

exports.remove = (req, res) => {
  db.query('DELETE FROM sessions WHERE id=?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: result.affectedRows });
  });
};

