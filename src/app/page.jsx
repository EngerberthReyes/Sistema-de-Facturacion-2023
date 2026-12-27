"use client";

import styles from "./styles-index.module.css";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { fetch } from "@/services/fetch.js";

const CLAVE_USUARIO_ACTUAL = "usuario_actual";
const CLAVE_USUARIOS_LOCAL = "usuarios_local";

const guardarUsuarioActual = (nombreUsuario, fuente = "postgres") => {
  if (typeof window === "undefined") return;

  const registro = {
    nombre_de_usuario: nombreUsuario,
    fecha: new Date().toISOString(),
    fuente,
  };

  window.localStorage.setItem(CLAVE_USUARIO_ACTUAL, JSON.stringify(registro));

  if (fuente === "localStorage") {
    try {
      const previos = JSON.parse(
        window.localStorage.getItem(CLAVE_USUARIOS_LOCAL) || "[]",
      );
      const lista = Array.isArray(previos) ? previos : [];
      lista.push(registro);
      window.localStorage.setItem(CLAVE_USUARIOS_LOCAL, JSON.stringify(lista));
    } catch {
      window.localStorage.setItem(
        CLAVE_USUARIOS_LOCAL,
        JSON.stringify([registro]),
      );
    }
  }
};

const enviarConTimeout = (nombreUsuario, ms = 4000) => {
  const peticion = fetch({
    url: "/API/usuario",
    method: "POST",
    body: { nombre: nombreUsuario },
  });

  const limiteTiempo = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Tiempo de espera agotado")), ms),
  );

  return Promise.race([peticion, limiteTiempo]);
};

export const Index = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [usuarios, setUsuarios] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const [errorServidor, setErrorServidor] = useState("");

  const enrutador = useRouter();

  useEffect(() => {
    let activo = true;

    (async () => {
      try {
        const respuesta = await fetch({
          url: "/API/usuario",
        });
        if (activo && Array.isArray(respuesta?.results)) {
          setUsuarios(respuesta.results);
          return;
        }
      } catch {
        
      }

      if (activo && typeof window !== "undefined") {
        try {
          const locales = window.localStorage.getItem(CLAVE_USUARIOS_LOCAL);
          if (locales) {
            const parseados = JSON.parse(locales);
            if (Array.isArray(parseados)) {
              setUsuarios(parseados);
            }
          }
        } catch {
          
        }
      }
    })();

    return () => {
      activo = false;
    };
  }, []);

  const navegarAClienteRegistrado = (datosDeUsuario, desdeLocalStorage) => {
    reset();
    const queryPayload = encodeURIComponent(
      JSON.stringify({
        ...datosDeUsuario,
        desdeLocalStorage,
      }),
    );
    enrutador.push(`/cliente-registrado?nombredeusuario=${queryPayload}`);
  };

  const enviar = handleSubmit(async (datosDeUsuario) => {
    const nombreLimpio = String(datosDeUsuario.nombre_de_usuario || "").trim();
    if (!nombreLimpio) return;

    const datosNormalizados = {
      ...datosDeUsuario,
      nombre_de_usuario: nombreLimpio,
    };

    setEnviando(true);
    setErrorServidor("");

    try {
      const respuesta = await enviarConTimeout(nombreLimpio, 4000);

      if (respuesta?.error) {
        setErrorServidor(
          typeof respuesta.error === "string"
            ? respuesta.error
            : "No se pudo registrar el usuario en la base de datos.",
        );
        return;
      }

      guardarUsuarioActual(nombreLimpio, "postgres");

      if (Array.isArray(respuesta?.results)) {
        setUsuarios(respuesta.results);
      }

      navegarAClienteRegistrado(datosNormalizados, false);
    } catch {
      guardarUsuarioActual(nombreLimpio, "localStorage");
      navegarAClienteRegistrado(datosNormalizados, true);
    } finally {
      setEnviando(false);
    }
  });

  return (
    <section className={styles.body}>
      <header className={styles.cabezera}>
        <section className={styles.contenedorTitulo}>
          <h1 className={styles.tituloHeader}>Inicio de Usuario</h1>
        </section>
      </header>
      <section className={styles.contenedorGeneral}>
        <section className={styles.contenedorInicio}>
          <form onSubmit={enviar}>
            <section className={styles.contenedorFormulario}>
              <section className={styles.contenedorInputs}>
                <h1 className={styles.titulo}>Iniciar Usuario</h1>
                <label className={styles.label} htmlFor="nombreUsuario">
                  Nombre de Usuario
                </label>
                <input
                  {...register("nombre_de_usuario", {
                    required: {
                      value: true,
                      message: "El Nombre de Usuario es Requerido",
                    },
                    minLength: {
                      value: 2,
                      message:
                        "El Nombre de Usuario Debe Tener Como Minimo 2 Caracteres",
                    },
                    maxLength: {
                      value: 32,
                      message:
                        "El Nombre de Usuario Debe Ser ó Tener Menos de 32 Caracteres",
                    },
                  })}
                  className={styles.input}
                  id="nombreUsuario"
                  type="text"
                  placeholder="Introduzca Su Nombre de Usuario"
                  disabled={enviando}
                />
                {errors.nombre_de_usuario && (
                  <p className={styles.errorInput}>
                    {errors.nombre_de_usuario.message}
                  </p>
                )}
                {errorServidor && (
                  <p
                    className={styles.errorInput}
                    style={{ marginTop: "0.5rem" }}
                  >
                    {errorServidor}
                  </p>
                )}
                <section className={styles.contenedorBotonFormulario}>
                  <button
                    type="submit"
                    className={styles.botonEnviar}
                    disabled={enviando}
                  >
                    {enviando ? "Ingresando..." : "Ingresar"}
                  </button>
                </section>
              </section>
            </section>
          </form>
        </section>
      </section>
      <footer className={styles.footer}>
        <p className={styles.textoFooter}>
          Sistema de Factuación. Versión 2.0 &copy;
        </p>
      </footer>
    </section>
  );
};

export default Index;
