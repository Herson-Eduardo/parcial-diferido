const nombreEstudiante = "Jose Manuel Flores";
const carnet = "SF2024-0145";
const edad = 20;

let notaParcial1 = 7.5;
let notaParcial2 = 8.2;
let notaFinal = 6.8;
let esRegular = true;

const estudiante = {
  nombre: nombreEstudiante,
  carnet: carnet,
  edad: edad,
  notas: {
    parcial1: notaParcial1,
    parcial2: notaParcial2,
    final: notaFinal
  },
  estado: esRegular,
  materias: ["Programación Estructurada", "Base de Datos", "Matemática"]
};

estudiante.seccion = "A";

const promedio = (estudiante.notas.parcial1 * 0.30) +
                 (estudiante.notas.parcial2 * 0.30) +
                 (estudiante.notas.final * 0.40);

const aprobado = promedio >= 6.0 ? "APROBADO" : "REPROBADO";
delete estudiante.estado;

const nombreFmt = estudiante.nombre.toUpperCase();
const carnetLower = estudiante.carnet.toLowerCase();
const carnetFmt = estudiante.carnet.toUpperCase();
const p1Fmt = estudiante.notas.parcial1.toFixed(2);
const p2Fmt = estudiante.notas.parcial2.toFixed(2);
const finFmt = estudiante.notas.final.toFixed(2);
const promFmt = promedio.toFixed(2);

const fechaActual = new Date(2025, 10, 6);
const d = fechaActual.getDate();
const m = fechaActual.getMonth() + 1;
const y = fechaActual.getFullYear();
const fechaFmt = `${d}/${m}/${y}`;

const totalMaterias = estudiante.materias.length;
const materiasLista = estudiante.materias.join(", ");

const reporte = `=== REGISTRO ACADEMICO ===
estudiante: ${nombreFmt} 
carnet: ${carnetFmt}
Edad: ${estudiante.edad} años 
Seccion: ${estudiante.seccion} 
fecha de registro: ${fechaFmt}
Calificaciones:
parcial 1 (30%):${p1Fmt}
parcial 2 (30%):${p2Fmt}
Examen final(40%):${finFmt}
---------------------
Promedio final: ${promFmt}
Estadi: ${aprobado}
Materias inscritas (${totalMaterias}): ${materiasLista} `;

console.log(reporte);