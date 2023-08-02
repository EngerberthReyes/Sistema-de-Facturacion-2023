import Image from "next/image";
import head from "next/head";
import "./styles-registrodecliente.css";
import {
  EnlaceCerrarSesion,
  EnlaceRegistrado,
  EnlaceIngresarClienteDos,
} from "@/components/enlace/enlace.jsx";

export default function RegistroDeCliente() {
  return (
    <>
      <head>
        <title>Registro de Cliente - Sistema de Facturación</title>
        <link rel="favicon" href="./icon.png" type="image/png" />
      </head>
      <body>
        <header class="cabezera">
          <section class="contenedor-titulo">
            <h1 class="titulo-header">Registro de Cliente</h1>
          </section>
          <section class="contenedor-botones-enlace">
            <button class="boton-usuario" href="./clienteregistrado.html">
              Usuario:
            </button>
            <section>
              <EnlaceRegistrado />
            </section>
            <section>
              <EnlaceCerrarSesion />
            </section>
          </section>
        </header>
        <section class="contenedor-general">
          <section class="contenedor-inicio">
            <form method="POST" action="./clienteregistrado.html">
              <section class="contenedor-formulario">
                <section class="contenedor-inputs">
                  <h1 class="titulo">Registrar Un Nuevo Cliente</h1>
                  <label for="Nombre">Nombre del Cliente</label>
                  <input
                    type="text"
                    id="Nombre"
                    placeholder="Ingrese el Nombre del Cliente"
                    required
                  />
                  <label for="Apellido">Apellido del Cliente</label>
                  <input
                    type="text"
                    id="Apellido"
                    placeholder="Ingrese el Apellido del Cliente"
                    required
                  />
                  <label for="Cedula">Nro de Cédula del Cliente: [V - E]</label>
                  <input
                    type="number"
                    id="Cedula"
                    placeholder="Ejem: 30434485"
                    required
                  />
                  <label for="Telefono">Nro de Telefono del Cliente</label>
                  <input
                    type="number"
                    id="Telefono"
                    placeholder="Ejem: 04129999999"
                    required
                  />
                  <section class="contenedor-boton-formulario">
                    <EnlaceIngresarClienteDos />
                  </section>
                </section>
              </section>
            </form>
          </section>
        </section>
        <footer class="footer">
          <p class="texto-footer">
            Sistema de Factuación. Versión 0.6 - Kleiver Chacón y Engerberth
            Reyes &copy;
          </p>
        </footer>
        <script type="text/javascript" src="Assets/JS/main.js"></script>
      </body>
    </>
  );
}