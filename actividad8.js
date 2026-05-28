const notasAlumno = [10, 10, 9.5, 9.5, 7.5];

let sumaNotas = 0;

for (let i = 0; i < notasAlumno.length; i++) {
  sumaNotas += notasAlumno[i];
}

// el promedio es la suma dividida por la cantidad de notas
const promedioNotas = sumaNotas / notasAlumno.length;

console.log(`Promedio: ${promedioNotas}`);

if (promedioNotas >= 6) {
  console.log("El alumno aprobó.");
} else {
  console.log("El alumno no aprobó.");
}
