const express = require('express');
const routes = require('./routes');

const app = express();

app.use(express.json());
app.use('/api', routes);

app.use((err, req, res, next) => {
  if (err && err.code === '23505') {
    return res.status(409).json({ message: 'Email já cadastrado.' });
  }
  return res.status(500).json({ message: 'Erro interno do servidor.' });
});

module.exports = app;
