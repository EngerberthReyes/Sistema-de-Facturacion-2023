/* Script tipo CRUD Interactivo de Archivos usando Node.js moderno */

import process from "node:process";
import fs from "node:fs/promises";
import path from "node:path";
import inquirer from "inquirer";

const comando = process.argv[2]?.toLowerCase();

const mostrarAyuda = () => {
  console.log(`
Bienvenido al Script CRUD Interactivo.
Uso: node crud.mjs <comando>

Comandos disponibles:
  crear     - Crea un nuevo archivo en una carpeta seleccionada
  editar    - Modifica el contenido de un archivo existente
  leer      - Muestra el contenido de un archivo
  eliminar  - Borra un archivo existente
  ayuda     - Muestra este menú
  `);
};

// Función auxiliar para verificar si un archivo existe sin bloquear el flujo
const archivoExiste = async (ruta) => {
  try {
    await fs.access(ruta);
    return true;
  } catch {
    return false;
  }
};

const crearArchivo = async () => {
  const { nombre, ubicacion } = await inquirer.prompt([
    {
      type: "input",
      name: "nombre",
      message: "¿Qué nombre desea darle al archivo?",
      default: "archivo.mjs",
    },
    {
      type: "list",
      name: "ubicacion",
      message: "¿Dónde desea ubicar el archivo?",
      choices: [
        "./",
        "Carpeta Script 1",
        "Carpeta Script 2",
        "Carpeta Script 3",
        "Carpeta Script 4",
      ],
      default: "./",
    },
  ]);

  const rutaCompleta = path.resolve(ubicacion, nombre);

  await fs.mkdir(ubicacion, { recursive: true });
  await fs.writeFile(rutaCompleta, "");

  console.log(`\nArchivo creado correctamente.`);
  console.log(`Nombre: ${nombre}`);
  console.log(`Ubicación exacta: ${rutaCompleta}\n`);
};

const editarArchivo = async () => {
  const { rutaArchivo, confirmar } = await inquirer.prompt([
    {
      type: "input",
      name: "rutaArchivo",
      message: "Ingrese la ruta del archivo que desea editar:",
      default: "./archivo.mjs",
    },
    {
      type: "confirm",
      name: "confirmar",
      message: "¿Está seguro que desea sobrescribir este archivo?",
      default: false,
    },
  ]);

  if (!confirmar) {
    console.log("Edición cancelada.");
    return;
  }

  if (!(await archivoExiste(rutaArchivo))) {
    console.error(`Error: El archivo "${rutaArchivo}" no existe.`);
    return;
  }

  // Leemos el contenido actual para cargarlo por defecto en el editor
  const contenidoActual = await fs.readFile(rutaArchivo, "utf-8");

  const { nuevoContenido } = await inquirer.prompt([
    {
      type: "editor",
      name: "nuevoContenido",
      message:
        "Edite el contenido del archivo (guarde y cierre el editor al terminar):",
      default: contenidoActual,
    },
  ]);

  await fs.writeFile(rutaArchivo, nuevoContenido);
  console.log("Archivo editado correctamente.");
};

const leerArchivo = async () => {
  const { rutaArchivo } = await inquirer.prompt([
    {
      type: "input",
      name: "rutaArchivo",
      message: "Ingrese la ruta del archivo que desea leer:",
      default: "./archivo.mjs",
    },
  ]);

  if (!(await archivoExiste(rutaArchivo))) {
    console.error(`Error: El archivo "${rutaArchivo}" no existe.`);
    return;
  }

  const contenido = await fs.readFile(rutaArchivo, "utf-8");
  console.log(
    `\n--- Contenido de ${rutaArchivo} ---\n${contenido}\n-----------------------------------\n`,
  );
};

const eliminarArchivo = async () => {
  const { rutaArchivo, confirmar } = await inquirer.prompt([
    {
      type: "input",
      name: "rutaArchivo",
      message: "Ingrese la ruta del archivo que desea eliminar:",
      default: "./archivo.mjs",
    },
    {
      type: "confirm",
      name: "confirmar",
      message: "¿Está seguro que desea eliminar este archivo permanentemente?",
      default: false,
    },
  ]);

  if (!confirmar) {
    console.log("Eliminación cancelada.");
    return;
  }

  if (!(await archivoExiste(rutaArchivo))) {
    console.error(`Error: El archivo "${rutaArchivo}" no existe.`);
    return;
  }

  await fs.unlink(rutaArchivo);
  console.log("Archivo eliminado correctamente.");
};

const iniciar = async () => {
  try {
    switch (comando) {
      case "crear":
        await crearArchivo();
        break;
      case "editar":
        await editarArchivo();
        break;
      case "leer":
        await leerArchivo();
        break;
      case "eliminar":
        await eliminarArchivo();
        break;
      case "ayuda":
        mostrarAyuda();
        break;
      default:
        console.log(
          'Comando no reconocido. Ejecuta "node crud.mjs ayuda" para ver las opciones.',
        );
        break;
    }
  } catch (error) {
    console.error(`Ocurrió un error inesperado: ${error.message}`);
  }
};

iniciar();
