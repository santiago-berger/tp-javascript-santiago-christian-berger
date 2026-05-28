const estudiante = {
  nombre: "Santiago Christian",
  apellido: "Berger",
  nota: 9.5
};

const estado = estudiante.nota >= 6 ? "Aprobó" : "No aprobó";

console.log(`
  Estudiante: ${estudiante.nombre} ${estudiante.apellido}
  Nota: ${estudiante.nota}
  Estado: ${estado}
`);