import Image from "next/image";
import head from "next/head";
import style from "./styles-registrodecliente.module.css";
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
      <body className={style.body}>
        <header className={style.cabezera}>
          <section className={style.contenedorTitulo}>
            <h1 className={style.tituloHeader}>Registro de Cliente</h1>
          </section>
          <section className={style.contenedorBotonesEnlace}>
            <button className={style.botonUsuario} href="./clienteregistrado.html">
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
        <section className={style.contenedorGeneral}>
          <section className={style.contenedorInicio}>
            <form method="POST" action="./clienteregistrado.html">
              <section className={style.contenedorFormulario}>
                <section className={style.contenedorInputs}>
                  <h1 className={style.titulo}>Registrar Un Nuevo Cliente</h1>
                  <label className={style.label} for="Nombre">Nombre del Cliente</label>
                  <input className={style.input}
                    type="text"
                    id="Nombre"
                    placeholder="Ingrese el Nombre del Cliente"
                    required
                  />
                  <label className={style.label} for="Apellido">Apellido del Cliente</label>
                  <input className={style.input}
                    type="text"
                    id="Apellido"
                    placeholder="Ingrese el Apellido del Cliente"
                    required
                  />
                  <label className={style.label} for="Cedula">Nro de Cédula del Cliente: [V - E]</label>
                  <input className={style.input}
                    type="number"
                    id="Cedula"
                    placeholder="Ejem: 30434485"
                    required
                  />
                  <label className={style.label} for="Telefono">Nro de Telefono del Cliente</label>
                  <input className={style.input}
                    type="number"
                    id="Telefono"
                    placeholder="Ejem: 04129999999"
                    required
                  />
                  <section className={style.contenedorBotonFormulario}>
                    <EnlaceIngresarClienteDos />
                  </section>
                </section>
              </section>
            </form>
          </section>
        </section>
        <footer className={style.footer}>
          <p className={style.textoFooter}>
            Sistema de Factuación. Versión 0.6 - Kleiver Chacón y Engerberth
            Reyes &copy;
          </p>
        </footer>
        <script type="text/javascript" src="Assets/JS/main.js"></script>
      </body>
    </>
  );
}