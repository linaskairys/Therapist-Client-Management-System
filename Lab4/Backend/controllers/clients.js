const db = require('../db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM clients', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { name, email, phone, regularity } = req.body;
  db.query(
    'INSERT INTO clients (name, email, phone, regularity) VALUES (?, ?, ?, ?)',
    [name, email, phone, regularity],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { name, email, phone, regularity } = req.body;
  db.query(
    'UPDATE clients SET name=?, email=?, phone=?, regularity=? WHERE id=?',
    [name, email, phone, regularity, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: result.affectedRows });
    }
  );
};

exports.remove = (req, res) => {
  db.query('DELETE FROM clients WHERE id=?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: result.affectedRows });
  });
};

