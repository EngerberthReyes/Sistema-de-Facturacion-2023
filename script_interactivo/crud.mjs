/* Script tipo Crud Interactivo de Escritura de Archivos, Leer y Puedes Pasarle Argumentos por Consola Usando Node.js */

import process from "node:process";
import fs from "fs";
import inquirer from "inquirer";

if (process.argv.length > 6 || process.argv[2] === "ayuda") {
  console.log(
    "Bienvenido a un Script tipo Crud Interactivo.\nComandos:\nCrear un Archivo: node crud.mjs crear\nEditar un Archivo: node crud.mjs 0 editar\nLeer un Archivo: node crud.mjs 0 0 leer\nEliminar un Archivo: node crud.mjs 0 0 0 eliminar"
  );
  process.exit();
}

if (process.argv[2] === "crear") {
  inquirer
    .prompt([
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
        default: "./", // Se Guardara en el mismo directorio del archivo del script
      },
    ])
    .then((respuestas) => {
      let { nombre: nombreArchivo, ubicacion: ubicacionArchivo } = respuestas;
      let ubicarCarpeta = ubicacionArchivo;
      if (ubicacionArchivo !== "./") {
        ubicarCarpeta = `./${ubicacionArchivo}`;
      }
      fs.mkdir(ubicarCarpeta, { recursive: true }, (error) => {
        if (error) {
          console.error(`No se pudo crear la carpeta: ${error.message}`);
          return;
        }

        console.log("Carpeta creada correctamente");

        fs.writeFile(`${ubicarCarpeta}/${nombreArchivo}`, "", (error) => {
          if (error) {
            console.error(`No se pudo crear el archivo: ${error.message}`);
            return;
          }

          if (ubicacionArchivo == "./") {
            ubicacionArchivo = `/nombreArchivo`;
          }

          console.log(`Archivo creado correctamente.
          Nombre del Archivo: ${nombreArchivo}.
          Ubicación del Archivo: ${process.argv[1] + "/" + nombreArchivo}`);
        });
      });
    });
} else if (process.argv[3] === "editar") {
  inquirer
    .prompt([
      {
        type: "confirm",
        name: "confirmacion",
        message: "¿Está seguro que desea editar un archivo existente?",
      },
      {
        type: "input",
        name: "rutaArchivo",
        message: "Ingrese la ruta del archivo que desea editar:",
        default: "./archivo.mjs",
      },
      {
        type: "editor",
        name: "nuevoContenido",
        message: "Ingrese los nuevos argumentos del archivo:",
      },
    ])
    .then((respuestas) => {
      const { confirmacion, rutaArchivo, nuevoContenido } = respuestas; //Se Desestructuracion de los objetos para obtener los valores en tres varaibles distintas
      if (!confirmacion) {
        console.log("Has cancelado la edición de este archivo");
        return;
      } // fs.constants.F_OK significa que la función fs.access() verificará solo si el archivo existe, pero no comprobará si el usuario actual tiene permisos para acceder a él.
      fs.access(rutaArchivo, fs.constants.F_OK, (error) => {
        if (error) {
          console.error(`El archivo no existe: ${error.message}`);
          return;
        }
        fs.writeFile(rutaArchivo, nuevoContenido, (error) => {
          if (error) {
            console.error(
              `No se pudo escribir en el archivo: ${error.message}`
            );
            return;
          }
          console.log("Archivo editado correctamente");
        });
      });
    });
} else if (process.argv[4] === "leer") {
  inquirer
    .prompt([
      {
        type: "input",
        name: "rutaArchivo",
        message: "Ingrese la ruta del archivo que desea leer:",
        default: "./archivo.mjs",
      },
    ])
    .then((respuestas) => {
      const { rutaArchivo } = respuestas;
      fs.access(rutaArchivo, fs.constants.F_OK, (error) => {
        if (error) {
          console.error(`El archivo no existe: ${error.message}`);
          return;
        }
        fs.readFile(rutaArchivo, "utf-8", (error, data) => {
          if (error) {
            console.error(`Error al leer el archivo: ${error.message}`);
            return;
          }
          console.log(`Argumentos contenidos en este archivo:\n${data}`);
        });
      });
    });
} else if (process.argv[5] === "eliminar") {
  inquirer
    .prompt([
      {
        type: "confirm",
        name: "confirmacion",
        message: "¿Está seguro que desea eliminar un archivo?",
      },
      {
        type: "input",
        name: "rutaArchivo",
        message: "Ingrese la ruta del archivo que desea eliminar:",
        default: "./archivo.mjs",
      },
    ])
    .then((respuestas) => {
      const { confirmacion, rutaArchivo } = respuestas;
      if (!confirmacion) {
        console.log("Has cancelado la eliminación del archivo");
        return;
      }
      fs.access(rutaArchivo, fs.constants.F_OK, (error) => {
        if (error) {
          console.error(`El archivo no existe: ${error.message}`);
          return;
        }
        fs.unlink(rutaArchivo, (error) => {
          if (error) {
            console.error(`No se pudo eliminar el archivo: ${error.message}`);
            return;
          }
          console.log("Archivo eliminado correctamente");
        });
      });
    });
} else {
  console.log(
    'Comando No Reconocido, escriba "node crud.mjs ayuda" en la consola para ver opciones de ayuda'
  );
  process.exit();
}