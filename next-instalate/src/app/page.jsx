"use client";

import Image from "next/image";
import head from "next/head";
import styles from "./styles-index.module.css";
import { EnlaceIngresarCliente } from "@/components/enlace/enlace.jsx";

export default function Index() {
  return (
    <>
      <head>
        <title>Inicio de Usuario - Sistema de Facturación</title>
        <link rel="favicon" href="./favicon.ico" type="image/ico" />
      </head>
      <body className={styles.body}>
        <header className={styles.cabezera}>
          <section className={styles.contenedorTitulo}>
            <h1 className={styles.tituloHeader}>Inicio de Usuario</h1>
          </section>
        </header>
        <section className={styles.contenedorGeneral}>
          <section className={styles.contenedorInicio}>
            <form>
              <section className={styles.contenedorFormulario}>
                <section className={styles.contenedorInputs}>
                  <h1 className={styles.titulo}>Iniciar Usuario</h1>
                  <label className={styles.label} for="Nombre">Nombre de Usuario</label>
                  <input
                    className={styles.input}
                    id="Nombre"
                    name="nombre"
                    type="text"
                    placeholder="Introduzca Su Nombre de Usuario"
                    required
                  />
                  <section className={styles.contenedorBotonFormulario}>
                    <EnlaceIngresarCliente />
                  </section>
                </section>
              </section>
            </form>
          </section>
        </section>
        <footer className={styles.footer}>
          <p className={styles.textoFooter}>
            Sistema de Factuación. Versión 0.6 - Kleiver Chacón y Engerberth
            Reyes &copy;
          </p>
        </footer>
      </body>
    </>
  );
}