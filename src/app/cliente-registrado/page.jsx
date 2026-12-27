"use client";

import style from "./styles-clienteregistrado.module.css";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { fetch } from "@/services/fetch.js";

const CLAVE_USUARIO_ACTUAL = "usuario_actual";
const CLAVE_CLIENTES_LOCAL = "clientes_local";

const obtenerSesionActiva = () => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CLAVE_USUARIO_ACTUAL);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (typeof parsed === "string") {
      const limpio = parsed.trim();
      return limpio ? { nombre_de_usuario: limpio } : null;
    }

    if (parsed && typeof parsed === "object") {
      const nombre =
        typeof parsed.nombre_de_usuario === "string"
          ? parsed.nombre_de_usuario.trim()
          : "";
      if (nombre) {
        return { ...parsed, nombre_de_usuario: nombre };
      }
    }

    return null;
  } catch {
    return null;
  }
};

const leerClientesLocales = () => {
  if (typeof window === "undefined") return [];
  try {
    const datos = JSON.parse(
      window.localStorage.getItem(CLAVE_CLIENTES_LOCAL) || "[]",
    );
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
};

const guardarClienteLocal = (nacionalidad, cedula) => {
  if (typeof window === "undefined") return;
  const actuales = leerClientesLocales();
  const cedulaNum = Number(cedula);
  const yaExiste = actuales.some(
    (c) =>
      c.nacionalidad === nacionalidad &&
      Number(c.cedula_de_cliente) === cedulaNum,
  );

  if (!yaExiste) {
    actuales.push({
      nacionalidad,
      cedula_de_cliente: cedulaNum,
      fuente: "localStorage",
      fecha: new Date().toISOString(),
    });
    window.localStorage.setItem(CLAVE_CLIENTES_LOCAL, JSON.stringify(actuales));
  }
};

const ClienteRegistrado = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      documentacion: "V",
      cedula: "",
    },
  });

  const enrutador = useRouter();

  const [sesion, setSesion] = useState(null);
  const [verificandoSesion, setVerificandoSesion] = useState(true);
  const [numeroCedula, setNumeroCedula] = useState();
  const [fetchComponents, setFetchComponents] = useState([]);
  const [usandoLocalStorage, setUsandoLocalStorage] = useState(false);
  const [mensajeErrorBase] = useState("La Cédula Ingresada No Esta Registrada");
  const [mensajeErrorDocumentacion] = useState(
    "La Cédula Ingresada Ya Esta Registrada Pero, La Nacionalidad Seleccionada Es Incorrecta",
  );
  const [swicth, setSwicth] = useState(false);
  const [swicthDocumentacion, setSwicthDocumentacion] = useState(false);
  const [tipoDeCedula, setTipoDeCedula] = useState("V");

  useEffect(() => {
    const sesionActual = obtenerSesionActiva();
    if (!sesionActual?.nombre_de_usuario) {
      setSesion(null);
      setVerificandoSesion(false);
      window.location.replace("/");
      return;
    }

    setSesion(sesionActual);
    setVerificandoSesion(false);
  }, []);

  useEffect(() => {
    if (!sesion?.nombre_de_usuario || verificandoSesion) return;

    let activo = true;

    (async () => {
      try {
        const respuesta = await fetch({
          url: "/API/cliente",
        });
        if (activo && Array.isArray(respuesta?.results)) {
          setFetchComponents(respuesta.results);
          setUsandoLocalStorage(false);
          return;
        }
      } catch {
        
      }

      if (activo) {
        const locales = leerClientesLocales();
        setFetchComponents(locales);
        setUsandoLocalStorage(true);
      }
    })();

    return () => {
      activo = false;
    };
  }, [sesion, verificandoSesion]);

  const bloquearTeclasNegativas = (event) => {
    if (["-", "+", "e", "E"].includes(event.key)) {
      event.preventDefault();
    }
  };

  const manejarPegado = (event) => {
    const textoPegado = event.clipboardData.getData("text");
    const soloDigitos = textoPegado.replace(/\D/g, "").slice(0, 8);
    event.preventDefault();
    setValue("cedula", soloDigitos, { shouldValidate: true });
  };

  const onSubmit = handleSubmit(async (cedulacliente) => {
    const sesionVigente = obtenerSesionActiva();
    const usuarioActivo = sesionVigente?.nombre_de_usuario?.trim() || "";

    if (!usuarioActivo) {
      window.location.replace("/");
      return;
    }

    const { cedula, documentacion: docSeleccionada } = cedulacliente;
    const cedulaNumerica = Number(cedula);
    setNumeroCedula(cedulaNumerica);

    const listaClientes = Array.isArray(fetchComponents) ? fetchComponents : [];

    if (listaClientes.length === 0 && usandoLocalStorage) {
      guardarClienteLocal(docSeleccionada, cedulaNumerica);
      setFetchComponents(leerClientesLocales());
      reset();
      enrutador.push(
        `/facturar?cedulacliente=${encodeURIComponent(
          JSON.stringify(cedulacliente),
        )}&nombredeusuario=${encodeURIComponent(
          JSON.stringify(usuarioActivo),
        )}`,
      );
      return;
    }

    if (listaClientes.length === 0) {
      setSwicth(true);
      setTimeout(() => {
        setSwicth(false);
      }, 1500);
      return;
    }

    const documentacionVerificada = listaClientes.some(
      (obj) =>
        obj.nacionalidad === docSeleccionada &&
        Number(obj.cedula_de_cliente) === cedulaNumerica,
    );

    const documentacionVerificadaPorMinimoError = listaClientes.some(
      (obj) =>
        obj.nacionalidad !== docSeleccionada &&
        Number(obj.cedula_de_cliente) === cedulaNumerica,
    );

    if (documentacionVerificada) {
      try {
        const respuesta = await fetch({
          url: "/API/cliente_usuario",
        });
        if (respuesta?.results) {
          setFetchComponents(respuesta.results);
        }
      } catch {
        
      }

      reset();
      enrutador.push(
        `/facturar?cedulacliente=${encodeURIComponent(
          JSON.stringify(cedulacliente),
        )}&nombredeusuario=${encodeURIComponent(
          JSON.stringify(usuarioActivo),
        )}`,
      );
    } else if (documentacionVerificadaPorMinimoError) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSwicthDocumentacion(true);
      setTimeout(() => {
        setSwicthDocumentacion(false);
      }, 2500);
    } else if (usandoLocalStorage) {
      guardarClienteLocal(docSeleccionada, cedulaNumerica);
      setFetchComponents(leerClientesLocales());
      reset();
      enrutador.push(
        `/facturar?cedulacliente=${encodeURIComponent(
          JSON.stringify(cedulacliente),
        )}&nombredeusuario=${encodeURIComponent(
          JSON.stringify(usuarioActivo),
        )}`,
      );
    } else {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSwicth(true);
      setTimeout(() => {
        setSwicth(false);
      }, 2500);
    }
  });

  const destruirSesion = () => {
    setSesion(null);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(CLAVE_USUARIO_ACTUAL);
      window.location.replace("/");
      return;
    }
    enrutador.push("/");
  };

  const nuevoCliente = () => {
    const usuarioActivo = obtenerSesionActiva()?.nombre_de_usuario || "";
    if (!usuarioActivo) {
      window.location.replace("/");
      return;
    }
    const usuarioParam = encodeURIComponent(JSON.stringify(usuarioActivo));

    if (numeroCedula) {
      enrutador.push(
        `/registro-de-cliente?nombredeusuario=${usuarioParam}&cedulaclientenuevo=${encodeURIComponent(
          JSON.stringify(numeroCedula),
        )}`,
      );
    } else {
      enrutador.push(`/registro-de-cliente?nombredeusuario=${usuarioParam}`);
    }
  };

  const tipoDeCedulaFuncion = (event) => {
    const valor = event.target.value;
    setTipoDeCedula(valor);
    setValue("documentacion", valor, { shouldValidate: true });
  };

  if (verificandoSesion || !sesion?.nombre_de_usuario) {
    return null;
  }

  return (
    <section className={style.body}>
      <header className={style.cabezera}>
        <section className={style.contenedorTitulo}>
          <h1 className={style.tituloHeader}>Ingresar Cliente Ya Registrado</h1>
        </section>
        <section className={style.contenedorBotonesEnlace}>
          <button type="button" className={style.botonUsuario}>
            Usuario: {sesion.nombre_de_usuario}
          </button>
          <section>
            <button
              type="button"
              className={style.botonRegcliente}
              onClick={nuevoCliente}
            >
              ¿Nuevo Cliente?
            </button>
          </section>
          <section>
            <button
              type="button"
              className={style.botonRegcliente}
              onClick={destruirSesion}
            >
              Cerrar Sesión
            </button>
          </section>
        </section>
      </header>
      <section className={style.contenedorGeneral} style={{ top: "0.5rem" }}>
        <section className={style.contenedorInicio}>
          <form onSubmit={onSubmit}>
            <section className={style.contenedorFormulario}>
              <section className={style.contenedorInputs}>
                <h1 className={style.titulo}>Ingresar Cliente Ya Registrado</h1>
                <label className={style.label} htmlFor="Cedula">
                  Nro de Cédula del Cliente: (8 Caracteres Min - Max)
                </label>
                <section className={style.contenedorCedulaInput}>
                  <select
                    {...register("documentacion", {
                      required: {
                        value: true,
                      },
                    })}
                    className={style.selecion}
                    onChange={tipoDeCedulaFuncion}
                    value={tipoDeCedula}
                  >
                    <option value="V">V</option>
                    <option value="E">E</option>
                  </select>
                  <input
                    className={style.input}
                    {...register("cedula", {
                      required: {
                        value: true,
                        message: "Debe Introducir Una Cedula",
                      },
                      validate: (valor) =>
                        Number(valor) >= 0 ||
                        "No Se Permiten Números Negativos",
                      pattern: {
                        value: /^\d{8}$/,
                        message:
                          "La Cedula Debe Tener 8 Caracteres Numericos [Caracter Oficial]",
                      },
                    })}
                    type="number"
                    min="0"
                    step="1"
                    id="Cedula"
                    placeholder="Ejem: 30434485"
                    onKeyDown={bloquearTeclasNegativas}
                    onPaste={manejarPegado}
                  />
                </section>
                {errors.cedula && (
                  <p className={style.errorInput}>{errors.cedula.message}</p>
                )}
                {swicth && (
                  <p
                    className={style.errorInput}
                    style={{ marginTop: "0.5rem" }}
                  >
                    {mensajeErrorBase}
                  </p>
                )}
                {swicthDocumentacion && (
                  <p
                    className={style.errorInput}
                    style={{ marginTop: "0.5rem", textAlign: "center" }}
                  >
                    {mensajeErrorDocumentacion}
                  </p>
                )}
                <section className={style.contenedorBotonFormulario}>
                  <button
                    type="submit"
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
          Sistema de Factuación. Versión 2.0 &copy;
        </p>
      </footer>
    </section>
  );
};

export default ClienteRegistrado;
