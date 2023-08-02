import Image from 'next/image'
import head from 'next/head'
import './styles-clienteregistrado.css'
import { EnlaceCerrarSesion, NuevoClienteLink, EnlaceIngresarFacturar } from '@/components/enlace/enlace.jsx'

export default function Index() {
  return (
    <>
    <head>
    <title>Cliente Ya Registrado - Sistema de Facturación</title>
    <link rel='icon' href='./libro.png' type='image/png' />
    </head>
  <body>
    <header class="cabezera">
      <section class="contenedor-titulo">
        <h1 class="titulo-header">Ingresar Cliente Ya Registrado</h1>
      </section>
      <section class="contenedor-botones-enlace">
        <button class="boton-usuario">
          Usuario:
        </button>
        <section>
        <NuevoClienteLink />
        </section>
        <section>
        <EnlaceCerrarSesion />
        </section>
      </section>
    </header>
    <section class="contenedor-general">
      <section class="contenedor-inicio">
        <form method="POST">
          <section class="contenedor-formulario">
            <section class="contenedor-inputs">
              <h1 class="titulo">Ingresar Cliente Ya Registrado</h1>
              <label for="Cedula">Nro de Cédula: [V - E]</label>
              <input
                type="number"
                id="Cedula"
                placeholder="Numero de Cédula del Cliente"
                required
              />
              <section class="contenedor-boton-formulario">
                <EnlaceIngresarFacturar />
              </section>
            </section>
          </section>
        </form>
      </section>
    </section>
    <footer class="footer">
      <p class="texto-footer">
        Sistema de Factuación. Versión 0.6 - Kleiver Chacón y Engerberth Reyes
        &copy;
      </p>
    </footer>
    <script type="text/javascript" src="Assets/JS/main.js"></script>
  </body>
  </>
  )
}
