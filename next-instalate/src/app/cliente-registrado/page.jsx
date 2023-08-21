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

  const destruirSesion = () => {
    enrutador.push("/");
  };

  const nuevoCliente = () => {
    enrutador.push("/registro-de-cliente");
  };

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
              <form
                method="POST"
                onSubmit={nuevoCliente} /* onSubmit={onSubmit} */
              >
                <button className={style.botonRegcliente}>
                  ¿Nuevo Cliente?
                </button>
              </form>
            </section>
            <section>
              <form method="POST" onSubmit={destruirSesion}>
                <button className={style.botonRegcliente}>Cerrar Sesión</button>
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
                    Nro de Cédula del Cliente: (8 Caracteres Min - Max)
                  </label>
                  <section className={style.contenedorCedulaInput}>
                    <select className={style.selecion}>
                      <option>V</option>
                      <option>E</option>
                    </select>
                    <input
                      className={style.input}
                      {...register("cedula", {
                        required: {
                          value: true,
                          message: "Debe Introducir Una Cedula",
                        },
                        minLength: {
                          value: 8,
                          message:
                            "La Cedula Debe Tener 8 Caracteres Numericos [Caracter Oficial]",
                        },
                        maxLength: {
                          value: 8,
                          message:
                            "La Cedula Debe Tener 8 Caracteres Numericos [Caracter Oficial]",
                        },
                      })}
                      type="number"
                      id="Cedula"
                      placeholder="Ejem: 30434485"
                    />
                  </section>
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