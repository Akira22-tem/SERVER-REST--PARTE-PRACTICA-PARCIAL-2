// Autor: kevin israel yugla suntaxi
// Descripción: Pruebas unitarias con TDD para cálculos académicos

describe('Calculadora de Estudiantes - [TU NOMBRE COMPLETO]', function () {
  // CASO DE PRUEBA 1: Calcular promedio
  describe('calcularPromedio()', function () {
    it('debe calcular correctamente el promedio de calificaciones', function () {
      // Arrange (Preparar)
      const calificaciones = [8.0, 9.0, 7.5, 8.5];
      const promedioEsperado = 8.25;

      // Act (Actuar)
      const resultado = calcularPromedio(calificaciones);

      // Assert (Afirmar)
      expect(resultado).toBe(promedioEsperado);
    });

    it('debe retornar 0 cuando el array está vacío', function () {
      // Arrange
      const calificaciones = [];

      // Act
      const resultado = calcularPromedio(calificaciones);

      // Assert
      expect(resultado).toBe(0);
    });

    it('debe manejar un solo valor correctamente', function () {
      // Arrange
      const calificaciones = [9.5];

      // Act
      const resultado = calcularPromedio(calificaciones);

      // Assert
      expect(resultado).toBe(9.5);
    });

    // *** NUEVA PRUEBA PARA CUBRIR EL BRANCH FALTANTE ***
    it('debe retornar 0 cuando el parámetro no es un array', function () {
      // Arrange
      const noEsArray = 'texto';

      // Act
      const resultado = calcularPromedio(noEsArray);

      // Assert
      expect(resultado).toBe(0);
    });

    // *** OTRA PRUEBA ADICIONAL ***
    it('debe retornar 0 cuando se pasa null', function () {
      // Arrange
      const valorNull = null;

      // Act
      const resultado = calcularPromedio(valorNull);

      // Assert
      expect(resultado).toBe(0);
    });
  });

  // CASO DE PRUEBA 2: Verificar aprobación
  describe('estaAprobado()', function () {
    it('debe retornar true cuando el promedio es mayor o igual a 7.0', function () {
      // Arrange
      const promedio = 8.5;

      // Act
      const resultado = estaAprobado(promedio);

      // Assert
      expect(resultado).toBe(true);
    });

    it('debe retornar false cuando el promedio es menor a 7.0', function () {
      // Arrange
      const promedio = 6.5;

      // Act
      const resultado = estaAprobado(promedio);

      // Assert
      expect(resultado).toBe(false);
    });

    it('debe retornar true cuando el promedio es exactamente 7.0', function () {
      // Arrange
      const promedio = 7.0;

      // Act
      const resultado = estaAprobado(promedio);

      // Assert
      expect(resultado).toBe(true);
    });
  });
});
