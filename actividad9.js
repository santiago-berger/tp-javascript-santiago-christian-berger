const nombreAlumno = "Santiago Christian Berger";
const notasAlumno = [10, 10, 9.5, 9.5, 7.5];

let sumaNotas = 0;

for (let i = 0; i < notasAlumno.length; i++) {
  sumaNotas += notasAlumno[i];
}

const promedioNotas = sumaNotas / notasAlumno.length;

let calificacionFinal;
if (promedioNotas >= 7) {
  calificacionFinal = "Muy bueno";
} else if (promedioNotas >= 6) {
  calificacionFinal = "Aprobado";
} else {
  calificacionFinal = "Desaprobado";
}

console.log(`Estudiante: ${nombreAlumno}`);
console.log(`Promedio: ${promedioNotas.toFixed(1)}`);
console.log(`Resultado: ${calificacionFinal}`);

