const express = require('express');
const usersRoutes = require('./usersRoutes');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.use('/users', usersRoutes);

module.exports = router;
