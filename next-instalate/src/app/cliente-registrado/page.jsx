import Image from 'next/image'
import Head from 'next/head'
import './styles-clienteregistrado.css'
import Enlace from '@/components/enlace/enlace.jsx'

export default function Index() {
  return (
    <>
    <Head>
    <title>Cliente Ya Registrado - Sistema de Facturación</title>
    <link rel='favicon' href='./favicon.ico' type='image/ico' />
    </Head>
  <body>
    <!-- Actualizacion Global - Version 0.5 -->
    <header class="cabezera">
      <section class="contenedor-titulo">
        <h1 class="titulo-header">Ingresar Cliente Ya Registrado</h1>
      </section>
      <section class="contenedor-botones-enlace">
        <button class="boton-usuario" href="./clienteregistrado.html">
          Usuario:
        </button>
        <button class="boton-regcliente" href="./clienteregistrado.html">
          ¿Nuevo Cliente?
        </button>
        <button class="boton-regcliente" href="./index.html">
          Cerrar Sesión
        </button>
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
                <Enlace href='/facturar' value='Ingresar' />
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
