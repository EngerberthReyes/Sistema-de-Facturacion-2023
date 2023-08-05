"use client";

import Image from "next/image";
import head from "next/head";
import style from "./styles-clienteregistrado.module.css";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import Link from "next/link";

export default function ClienteRegistrado() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const enrutador = useRouter();

  const onSubmit = handleSubmit((data) => {
    console.log(data);

    reset();

    enrutador.push("/facturar");
  });

  console.log(errors);

  return (
    <>
      <head>
        <title>Cliente Ya Registrado - Sistema de Facturación</title>
        <link rel="shorcut icon" href="./icon.ico" />
      </head>
      <body className={style.body}>
        <header className={style.cabezera}>
          <section className={style.contenedorTitulo}>
            <h1 className={style.tituloHeader}>
              Ingresar Cliente Ya Registrado
            </h1>
          </section>
          <section className={style.contenedorBotonesEnlace}>
            <button className={style.botonUsuario}>Usuario:</button>
            <section>
              <form method="POST" onSubmit={onSubmit}>
                <Link href="/registro-de-cliente">
                  <button className={style.botonRegcliente}>
                    ¿Nuevo Cliente?
                  </button>
                </Link>
              </form>
            </section>
            <section>
              <form method="POST" onSubmit={onSubmit}>
                <Link href="/">
                  <button className={style.botonRegcliente}>
                    Cerrar Sesión
                  </button>
                </Link>
              </form>
            </section>
          </section>
        </header>
        <section className={style.contenedorGeneral}>
          <section className={style.contenedorInicio}>
            <form method="POST" onSubmit={onSubmit}>
              <section className={style.contenedorFormulario}>
                <section className={style.contenedorInputs}>
                  <h1 className={style.titulo}>
                    Ingresar Cliente Ya Registrado
                  </h1>
                  <label className={style.label} htmlFor="Cedula">
                    Nro de Cédula: [V - E]
                  </label>
                  <input
                    className={style.input}
                    {...register("cedula", {
                      required: {
                        value: true,
                        message: "La Cedula es Requerida",
                      },
                      minLength: {
                        value: 8,
                        message:
                          "La Cedula Debe Tener Como Minimo 8 Caracteres [Caracter Oficial]",
                      },
                    })}
                    type="number"
                    id="Cedula"
                    placeholder="Numero de Cédula del Cliente"
                  />
                  {errors.cedula && (
                    <p className={style.errorInput}>{errors.cedula.message}</p>
                  )}
                  <section className={style.contenedorBotonFormulario}>
                    <button
                      className={`${style.botonEnviar} ${style.botonFactura}`}
                    >
                      Ingresar
                    </button>
                  </section>
                </section>
              </section>
            </form>
          </section>
        </section>
        <footer className={style.footer}>
          <p className={style.textoFooter}>
            Sistema de Factuación. Versión 0.7 - Kleiver Chacón y Engerberth
            Reyes &copy;
          </p>
        </footer>
      </body>
    </>
  );
}
