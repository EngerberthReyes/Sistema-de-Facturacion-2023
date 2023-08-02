import Image from 'next/image'
import Head from 'next/head'
import './styles-index.css'
import Enlace from '@/components/enlace/enlace.jsx'

export default function Index() {
  return (
    <>
    <Head>
    <title>Inicio de Usuario - Sistema de Facturación</title>
    <link rel='favicon' href='./favicon.ico' type='image/ico' />
    </Head>
      <body>
    <header class='cabezera'>
      <section class='contenedor-titulo'>
        <h1 class='titulo-header'>Inicio de Usuario</h1>
      </section>
    </header>
    <section class='contenedor-general'>
      <section class='contenedor-inicio'>
        <form method='POST' action='/facturar'>
          <section class='contenedor-formulario'>
            <section class='contenedor-inputs'>
              <h1 class='titulo'>Iniciar Usuario</h1>
              <label for='Nombre'>Nombre de Usuario</label>
              <input
                id='Nombre'
                type='text'
                placeholder='Introduzca Su Nombre de Usuario'
                required
              />
              <section class='contenedor-boton-formulario'>
              <Enlace href='/cliente-registrado'/>
              </section>
            </section>
          </section>
        </form>
      </section>
    </section>
    <footer class='footer'>
      <p class='texto-footer'>
        Sistema de Factuación. Versión 0.6 - Kleiver Chacón y Engerberth Reyes
        &copy;
      </p>
    </footer>
  </body>
  </>
  )
}
