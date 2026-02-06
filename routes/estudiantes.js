// Autor: Kevin Israel yugla suntaxi
// Descripción: Rutas para gestión de estudiantes

const express = require('express');
const router = express.Router();

// Base de datos simulada (datos reales y coherentes)
const estudiantes = [
  {
    id: 1,
    nombre: 'María González',
    carrera: 'Ingeniería en Sistemas',
    promedio: 8.5,
    semestre: 6,
  },
  {
    id: 2,
    nombre: 'Carlos Ramírez',
    carrera: 'Ingeniería en Sistemas',
    promedio: 9.2,
    semestre: 7,
  },
  {
    id: 3,
    nombre: 'Ana Martínez',
    carrera: 'Ingeniería de Software',
    promedio: 8.8,
    semestre: 5,
  },
];

// GET - Obtener todos los estudiantes
router.get('/', (req, res) => {
  res.json({
    success: true,
    total: estudiantes.length,
    data: estudiantes,
  });
});

// GET - Obtener estudiante por ID (parámetro en URL)
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const estudiante = estudiantes.find((e) => e.id === id);

  if (estudiante) {
    res.json({
      success: true,
      data: estudiante,
    });
  } else {
    res.status(404).json({
      success: false,
      mensaje: 'Estudiante no encontrado',
    });
  }
});

module.exports = router;
