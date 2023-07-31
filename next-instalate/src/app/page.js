import Image from 'next/image'
import '@/components/assets/CSS/styles-index.css'

export default function Home() {
  return (
      <body>
    <header class="cabezera">
      <section class="contenedor-titulo">
        <h1 class="titulo-header">Inicio de Usuario</h1>
      </section>
    </header>
    <section class="contenedor-general">
      <section class="contenedor-inicio">
        <form method="POST" action="./clienteregistrado.html">
          <section class="contenedor-formulario">
            <section class="contenedor-inputs">
              <h1 class="titulo">Iniciar Usuario</h1>
              <label for="Nombre">Nombre de Usuario</label>
              <input
                type="text"
                name="Nombre"
                placeholder="Introduzca Su Nombre de Usuario"
                required
              />
              <section class="contenedor-boton-formulario">
                <button class="boton-enviar" href="./clienteregistrado.html">
                  Ingresar
                </button>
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
  </body>
  )
}
