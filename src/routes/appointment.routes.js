const express = require('express');
const Appointment = require('../models/Appointment');
const Service = require('../models/Service');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { serviceId, date } = req.body;

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ error: 'Serviço não encontrado' });
    }

    const start = new Date(date);
    const end = new Date(start.getTime() + service.duration * 60000);

    const conflict = await Appointment.findOne({
      service: serviceId,
      date: {
        $gte: start,
        $lt: end
      }
    });

    if (conflict) {
      return res.status(400).json({ error: 'Horário indisponível' });
    }

    const appointment = await Appointment.create({
      service: serviceId,
      date: start
    });

    return res.status(201).json(appointment);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao criar agendamento' });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('service');

    return res.json(appointments);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao listar agendamentos' });
  }
});

module.exports = router;