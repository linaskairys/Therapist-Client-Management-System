const db = require('../db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM therapists', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { title, name, email, location, years, availability } = req.body;
  db.query(
    'INSERT INTO therapists (title, name, email, location, years, availability) VALUES (?, ?, ?, ?, ?, ?)',
    [title, name, email, location, years, availability],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { title, name, email, location, years, availability } = req.body;
  db.query(
    'UPDATE therapists SET title=?, name=?, email=?, location=?, years=?, availability=? WHERE id=?',
    [title, name, email, location, years, availability, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: result.affectedRows });
    }
  );
};

exports.remove = (req, res) => {
  db.query('DELETE FROM therapists WHERE id=?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: result.affectedRows });
  });
};
