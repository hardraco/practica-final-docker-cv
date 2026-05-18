const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());

app.get('/cv', (req, res) => {
  const personaQuery = 'SELECT * FROM persona LIMIT 1';
  const formacionQuery = 'SELECT * FROM formacion';

  db.query(personaQuery, (err, personaResult) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    db.query(formacionQuery, (err, formacionResult) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        persona: personaResult[0],
        formacion: formacionResult
      });
    });
  });
});

app.listen(4000, () => {
  console.log('Backend ejecutándose en puerto 4000');
});