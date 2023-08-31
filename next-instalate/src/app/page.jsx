"use client";

import head from "next/head";
import styles from "./styles-index.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export default function Index() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const enrutador = useRouter();

  const onSubmit = handleSubmit((datosDeUsuario) => {
    alert(JSON.stringify(
        datosDeUsuario
      ));

    reset();

enrutador.push(`/cliente-registrado`);

{/*
enrutador.push(`/cliente-registrado?nombredeusuario=${JSON.stringify(
        datosDeUsuario
      )}`);
      */}
  });

  console.log(errors);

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
            <form method="POST" onSubmit={onSubmit}>
              <section className={styles.contenedorFormulario}>
                <section className={styles.contenedorInputs}>
                  <h1 className={styles.titulo}>Iniciar Usuario</h1>
                  <label className={styles.label} htmlFor="Nombre">
                    Nombre de Usuario
                  </label>
                  <input
                    {...register("nombreUsuario", {
                      required: {
                        value: true,
                        message: "El Nombre de Usuario es Requerido",
                      },
                      minLength: {
                        value: 2,
                        message:
                          "El Nombre de Usuario Debe Tener Como Minimo 2 Caracteres",
                      },
                    })}
                    className={styles.input}
                    id="Nombre"
                    type="text"
                    placeholder="Introduzca Su Nombre de Usuario"
                  />
                  {errors.nombreUsuario && (
                    <p className={styles.errorInput}>
                      {errors.nombreUsuario.message}
                    </p>
                  )}
                  <section className={styles.contenedorBotonFormulario}>
                    <button className={styles.botonEnviar}>Ingresar</button>
                  </section>
                </section>
              </section>
            </form>
          </section>
        </section>
        <footer className={styles.footer}>
          <p className={styles.textoFooter}>
            Sistema de Factuación. Versión 0.8 - Kleiver Chacón y Engerberth
            Reyes &copy;
          </p>
        </footer>
      </body>
    </>
  );
}