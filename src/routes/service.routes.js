const express = require('express');
const Service = require('../models/Service');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, duration } = req.body;

    const service = await Service.create({
      name,
      duration,
      user: req.userId
    });

    return res.status(201).json(service);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao criar serviço' });
  }
});

router.get('/', async (req, res) => {
  try {
    const services = await Service.find().populate('user', 'name email');
    return res.json(services);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao listar serviços' });
  }
});

module.exports = router;