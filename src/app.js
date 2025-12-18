const express = require('express');
const authRoutes = require('./routes/auth.routes');
const serviceRoutes = require('./routes/service.routes');
const appointmentRoutes = require('./routes/appointment.routes');

const app = express();

// Middleware para JSON
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/services', serviceRoutes);
app.use('/appointments', appointmentRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'API rodando' });
});

module.exports = app;