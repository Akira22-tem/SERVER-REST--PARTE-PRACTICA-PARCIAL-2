// Autor: kevin israel yugla suntaxi
// Descripción: Funciones para cálculos académicos

// Función para calcular el promedio de calificaciones
function calcularPromedio(calificaciones) {
  if (!Array.isArray(calificaciones) || calificaciones.length === 0) {
    return 0;
  }

  const suma = calificaciones.reduce((acc, cal) => acc + cal, 0);
  return parseFloat((suma / calificaciones.length).toFixed(2));
}

// Función para determinar si un estudiante está aprobado
function estaAprobado(promedio) {
  return promedio >= 7.0;
}

/* istanbul ignore next */
// Solo exportar si estamos en Node.js (para el servidor)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    calcularPromedio,
    estaAprobado,
  };
}
