const express = require('express');
const userService = require('../services/userService');

const router = express.Router();

// GET /users - Obtener todos los usuarios
router.get('/', (req, res) => {
  try {
    const users = userService.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /users/:id - Obtener usuario por ID
router.get('/:id', (req, res) => {
  try {
    const user = userService.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /users - Crear nuevo usuario
router.post('/', (req, res) => {
  try {
    const newUser = userService.createUser(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /users/:id - Eliminar usuario
router.delete('/:id', (req, res) => {
  try {
    userService.deleteUser(req.params.id);
    res.status(204).send();
  } catch (error) {
    if (error.message === 'Usuario no encontrado') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// GET /users/stats - Obtener estadísticas
router.get('/stats', (req, res) => {
  try {
    const stats = userService.getStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

