import Image from 'next/image'
import head from 'next/head'
import style from './styles-clienteregistrado.module.css'
import { EnlaceCerrarSesion, NuevoClienteLink, EnlaceIngresarFacturar } from '@/components/enlace/enlace.jsx'

export default function Index() {
  return (
    <>
    <head>
    <title>Cliente Ya Registrado - Sistema de Facturación</title>
    <link rel='icon' href='./libro.png' type='image/png' />
    </head>
  <body className={style.body}>
    <header className={style.cabezera}>
      <section className={style.contenedorTitulo}>
        <h1 className={style.tituloHeader}>Ingresar Cliente Ya Registrado</h1>
      </section>
      <section className={style.contenedorBotonesEnlace}>
        <button className={style.botonUsuario}>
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
    <section className={style.contenedorGeneral}>
      <section className={style.contenedorInicio}>
        <form method="POST">
          <section className={style.contenedorFormulario}>
            <section className={style.contenedorInputs}>
              <h1 className={style.titulo}>Ingresar Cliente Ya Registrado</h1>
              <label className={style.label} for="Cedula">Nro de Cédula: [V - E]</label>
              <input className={style.input}
                type="number"
                id="Cedula"
                placeholder="Numero de Cédula del Cliente"
                required
              />
              <section className={style.contenedorBotonFormulario}>
                <EnlaceIngresarFacturar />
              </section>
            </section>
          </section>
        </form>
      </section>
    </section>
    <footer className={style.footer}>
      <p className={style.textoFooter}>
        Sistema de Factuación. Versión 0.6 - Kleiver Chacón y Engerberth Reyes
        &copy;
      </p>
    </footer>
  </body>
  </>
  )
}
