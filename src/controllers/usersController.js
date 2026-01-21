const usersModel = require('../models/usersModel');

function validatePayload(body) {
  if (!body || typeof body.name !== 'string' || typeof body.email !== 'string') {
    return 'Campos "name" e "email" são obrigatórios.';
  }
  if (!body.name.trim() || !body.email.trim()) {
    return 'Campos "name" e "email" não podem ser vazios.';
  }
  return null;
}

async function listUsers(req, res, next) {
  try {
    const users = await usersModel.getAllUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
}

async function getUser(req, res, next) {
  try {
    const user = await usersModel.getUserById(Number(req.params.id));
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
}

async function createUser(req, res, next) {
  try {
    const validation = validatePayload(req.body);
    if (validation) {
      return res.status(400).json({ message: validation });
    }
    const user = await usersModel.createUser({
      name: req.body.name.trim(),
      email: req.body.email.trim(),
    });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const validation = validatePayload(req.body);
    if (validation) {
      return res.status(400).json({ message: validation });
    }
    const user = await usersModel.updateUser(Number(req.params.id), {
      name: req.body.name.trim(),
      email: req.body.email.trim(),
    });
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    const deleted = await usersModel.deleteUser(Number(req.params.id));
    if (!deleted) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
};
