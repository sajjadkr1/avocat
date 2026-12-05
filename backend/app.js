const express = require('express');
const cors = require('cors');
const rendezVousRoutes = require('./routes/rendez-vous.routes');
const avocatRoutes = require('./routes/avocat.routes');
const adminRoutes = require('./routes/admin.routes');
const utilisateurRoutes = require('./routes/utilisateur.routes');
const path = require('path');

const app = express();

// Permet à Express de lire les données JSON
app.use(express.json());
app.use(
    '/uploads',
    express.static(path.join(__dirname, 'uploads'))
);
// Autorise le frontend Angular à communiquer avec notre API
const allowedOrigins = (process.env.CORS_ORIGINS || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: allowedOrigins
}));

// Routes des avocats
app.use('/api/avocats', avocatRoutes);
app.use('/api/utilisateurs', utilisateurRoutes);
app.use('/api/rendez-vous', rendezVousRoutes);
app.use('/api/admin', adminRoutes);

module.exports = app;