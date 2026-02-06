// Autor: kevin israel yugla suntaxi
// Descripción: Cliente para consumir servicios REST de estudiantes

const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api/estudiantes';

// Función para obtener todos los estudiantes
async function obtenerEstudiantes() {
  try {
    console.log('\n****OBTENIENDO TODOS LOS ESTUDIANTES****');
    console.log('Desarrollado por:kevin israel yugla suntaxi\n');

    const response = await axios.get(BASE_URL);

    console.log('Total de estudiantes:', response.data.total);
    console.log('\nListado de estudiantes:');

    response.data.data.forEach((estudiante) => {
      console.log(`\n  ID: ${estudiante.id}`);
      console.log(`  Nombre: ${estudiante.nombre}`);
      console.log(`  Carrera: ${estudiante.carrera}`);
      console.log(`  Promedio: ${estudiante.promedio}`);
      console.log(`  Semestre: ${estudiante.semestre}`);
    });
  } catch (error) {
    console.error('Error al obtener estudiantes:', error.message);
  }
}

// Función para obtener un estudiante por ID
async function obtenerEstudiantePorId(id) {
  try {
    console.log(`\n***** OBTENIENDO ESTUDIANTE CON ID: ${id} *****`);
    console.log('Desarrollado por: kevin israel yugla suntaxi\n');

    const response = await axios.get(`${BASE_URL}/${id}`);
    const estudiante = response.data.data;

    console.log(`  ID: ${estudiante.id}`);
    console.log(`  Nombre: ${estudiante.nombre}`);
    console.log(`  Carrera: ${estudiante.carrera}`);
    console.log(`  Promedio: ${estudiante.promedio}`);
    console.log(`  Semestre: ${estudiante.semestre}`);
  } catch (error) {
    console.error('Error:', error.response?.data?.mensaje || error.message);
  }
}

// Ejecutar las pruebas
async function ejecutarPruebas() {
  await obtenerEstudiantes();
  await obtenerEstudiantePorId(1);
  await obtenerEstudiantePorId(2);
}

ejecutarPruebas();
