const express = require('express');
const mysql = require('mysql2/promise');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

const pool = mysql.createPool({ host: 'localhost', user: 'root', password: '', database: 'agenda_db' });

app.get('/', (req, res) => res.render('menu'));

app.get('/contatos', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM contatos');
  res.render('contatos', { contatos: rows, edit: null });
});

app.post('/contatos/add', async (req, res) => {
  const { nome, empresa, telefone } = req.body;
  await pool.query('INSERT INTO contatos (nome, empresa, telefone) VALUES (?, ?, ?)', [nome, empresa, telefone]);
  res.redirect('/contatos');
});

app.get('/contatos/deletar/:id', async (req, res) => {
  await pool.query('DELETE FROM contatos WHERE id = ?', [req.params.id]);
  res.redirect('/contatos');
});

app.get('/contatos/editar/:id', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM contatos');
  const [edit] = await pool.query('SELECT * FROM contatos WHERE id = ?', [req.params.id]);
  res.render('contatos', { contatos: rows, edit: edit[0] });
});

app.post('/contatos/editar/:id', async (req, res) => {
  const { nome, empresa, telefone } = req.body;
  await pool.query('UPDATE contatos SET nome=?, empresa=?, telefone=? WHERE id=?', [nome, empresa, telefone, req.params.id]);
  res.redirect('/contatos');
});

app.get('/fornecedores', (req, res) => res.render('fornecedores'));

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
