// Autor: Kevin Israel yugla suntaxi
// Fecha: 05/02/2026
// Descripción: Servidor Express para gestión de estudiantes

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Importar rutas
const estudiantesRoutes = require('./routes/estudiantes');
app.use('/api/estudiantes', estudiantesRoutes);

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Servidor activo - Examen Programación Avanzada',
    autor: 'kevin israel yugla suntaxi',
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
  console.log(`Desarrollado por: Kevin Israel yugla suntaxi`);
});

module.exports = app;
