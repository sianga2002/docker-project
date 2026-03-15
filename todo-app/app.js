const express = require('express');
const { Client } = require('pg');
const app = express();

app.use(express.json());

const client = new Client({
  host: 'db',
  port: 5432,
  database: 'tododb',
  user: 'postgres',
  password: 'todopass',
});

// Wait 5 seconds before connecting
setTimeout(() => {
  client.connect().catch(err => console.error('DB Connection error:', err));
}, 5000);

app.get('/todos', async (req, res) => {
  try {
    const result = await client.query('SELECT * FROM todos');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/todos', async (req, res) => {
  try {
    const { title } = req.body;
    const result = await client.query(
      'INSERT INTO todos (title) VALUES ($1) RETURNING *',
      [title]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log('Todo app running on port 3000');
});
