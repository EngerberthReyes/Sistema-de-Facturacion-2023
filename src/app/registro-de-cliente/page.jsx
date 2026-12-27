"use client";

import { Suspense, useState, useEffect } from "react";
import style from "./styles-registrodecliente.module.css";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { fetch } from "@/services/fetch.js";

const CLAVE_USUARIO_ACTUAL = "usuario_actual";
const CLAVE_CLIENTES_LOCAL = "clientes_local";

const obtenerNombreUsuario = (param) => {
  if (!param) {
    if (typeof window !== "undefined") {
      try {
        const guardado = JSON.parse(
          window.localStorage.getItem(CLAVE_USUARIO_ACTUAL) || "null",
        );
        if (guardado?.nombre_de_usuario) {
          return guardado.nombre_de_usuario;
        }
      } catch {
        // Ignora errores de lectura
      }
    }
    return "";
  }

  try {
    const decodificado = decodeURIComponent(param);
    const parseado = JSON.parse(decodificado);
    if (typeof parseado === "string") {
      return parseado.replace(/[/"]/g, "");
    }
    if (parseado?.nombre_de_usuario) {
      return String(parseado.nombre_de_usuario).replace(/[/"]/g, "");
    }
    return decodificado.replace(/[/"]/g, "");
  } catch {
    return String(param).replace(/[/"]/g, "");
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

const guardarClienteEnLocalStorage = (datos) => {
  if (typeof window === "undefined") return;
  const actuales = leerClientesLocales();
  const cedulaNum = Number(datos.cedula);
  const nuevoRegistro = {
    nombre: datos.nombre,
    apellido: datos.apellido,
    nacionalidad: datos.documentacion,
    cedula_de_cliente: cedulaNum,
    telefono: datos.telefono,
    fuente: "localStorage",
    fecha: new Date().toISOString(),
  };

  const indiceExistente = actuales.findIndex(
    (c) => Number(c.cedula_de_cliente) === cedulaNum,
  );

  if (indiceExistente >= 0) {
    actuales[indiceExistente] = nuevoRegistro;
  } else {
    actuales.push(nuevoRegistro);
  }

  window.localStorage.setItem(CLAVE_CLIENTES_LOCAL, JSON.stringify(actuales));
};

const fetchConTimeout = (opciones, ms = 3000) => {
  const peticion = fetch(opciones);
  const limite = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Tiempo de espera agotado")), ms),
  );
  return Promise.race([peticion, limite]);
};

const RegistroDeClienteContenido = () => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      documentacion: "V",
      nombre: "",
      apellido: "",
      cedula: "",
      telefono: "",
    },
  });

  const enrutadorValor = useSearchParams();
  const paramUsuario = enrutadorValor.get("nombredeusuario");
  const nombreDeUsuario = obtenerNombreUsuario(paramUsuario);
  const cedulaClienteNuevo = enrutadorValor.get("cedulaclientenuevo");
  const enrutador = useRouter();

  const [fetchComponents, setFetchComponents] = useState([]);
  const [usandoLocalStorage, setUsandoLocalStorage] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [mensajeErrorBase] = useState(
    "La Cédula Proporcionada Ya Está Registrada. Por favor, Proporcione Otra Cédula Para Continuar",
  );
  const [swicth, setSwicth] = useState(false);

  const tipoDeCedula = watch("documentacion", "V");
  const cedulaActual = watch("cedula", "");

  useEffect(() => {
    if (cedulaClienteNuevo) {
      const limpia = String(cedulaClienteNuevo).replace(/\D/g, "").slice(0, 8);
      if (limpia) {
        setValue("cedula", limpia, {
          shouldValidate: true,
          shouldDirty: true,
        });
      }
    }
  }, [cedulaClienteNuevo, setValue]);

  useEffect(() => {
    let activo = true;

    (async () => {
      try {
        const respuesta = await fetchConTimeout({
          url: "/API/cliente",
        });
        if (activo && Array.isArray(respuesta?.results)) {
          setFetchComponents(respuesta.results);
          setUsandoLocalStorage(false);
          return;
        }
      } catch {
        // Sin conexión o sin BD: usa respaldo local
      }

      if (activo) {
        setFetchComponents(leerClientesLocales());
        setUsandoLocalStorage(true);
      }
    })();

    return () => {
      activo = false;
    };
  }, []);

  useEffect(() => {
    if (!swicth) return;
    const cedulaNum = Number(cedulaActual);
    const yaExiste =
      !usandoLocalStorage &&
      Array.isArray(fetchComponents) &&
      fetchComponents.some(
        (obj) => Number(obj.cedula_de_cliente) === cedulaNum,
      );

    if (!yaExiste) {
      setSwicth(false);
    }
  }, [cedulaActual, fetchComponents, swicth, usandoLocalStorage]);

  const tipoDeCedulaFuncion = (event) => {
    setValue("documentacion", event.target.value, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const bloquearTeclasNegativas = (event) => {
    if (["-", "+", "e", "E"].includes(event.key)) {
      event.preventDefault();
    }
  };

  const manejarPegadoNumerico = (campo, maxDigitos) => (event) => {
    const textoPegado = event.clipboardData.getData("text");
    const soloDigitos = textoPegado.replace(/\D/g, "").slice(0, maxDigitos);
    event.preventDefault();
    setValue(campo, soloDigitos, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const navegarAFacturar = (datos) => {
    reset();
    enrutador.push(
      `/facturar?cedulacliente=${encodeURIComponent(
        JSON.stringify(datos),
      )}&nombredeusuario=${encodeURIComponent(
        JSON.stringify(nombreDeUsuario),
      )}`,
    );
  };

  const onSubmit = handleSubmit(async (datos) => {
    const { cedula } = datos;
    setEnviando(true);

    const listaClientes = Array.isArray(fetchComponents) ? fetchComponents : [];
    const documentacionVerificada =
      !usandoLocalStorage &&
      listaClientes.some(
        (obj) => Number(obj.cedula_de_cliente) === Number(cedula),
      );

    if (documentacionVerificada) {
      setEnviando(false);
      setSwicth(true);
      setTimeout(() => {
        setSwicth(false);
      }, 2500);
      return;
    }

    try {
      const response = await fetchConTimeout({
        url: "/API/cliente",
        method: "POST",
        body: { clienteDatos: datos },
      });

      if (!response || response.error) {
        guardarClienteEnLocalStorage(datos);
        setFetchComponents(leerClientesLocales());
        setUsandoLocalStorage(true);
        navegarAFacturar(datos);
        return;
      }

      try {
        const respuesta = await fetchConTimeout({
          url: "/API/cliente_usuario",
        });
        if (respuesta?.results) {
          setFetchComponents(respuesta.results);
        }
      } catch {}

      navegarAFacturar(datos);
    } catch {
      guardarClienteEnLocalStorage(datos);
      setFetchComponents(leerClientesLocales());
      setUsandoLocalStorage(true);
      navegarAFacturar(datos);
    } finally {
      setEnviando(false);
    }
  });

  const romperSesion = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(CLAVE_USUARIO_ACTUAL);
    }
    enrutador.push("/");
  };

  const clienteRegistrado = () => {
    enrutador.push(
      `/cliente-registrado?nombredeusuario=${encodeURIComponent(
        JSON.stringify(nombreDeUsuario),
      )}`,
    );
  };

  return (
    <section className={style.body}>
      <header className={style.cabezera}>
        <section className={style.contenedorTitulo}>
          <h1 className={style.tituloHeader}>Registro de Cliente</h1>
        </section>
        <section className={style.contenedorBotonesEnlace}>
          <button type="button" className={style.botonUsuario}>
            Usuario: {nombreDeUsuario}
          </button>
          <section>
            <button
              type="button"
              className={style.botonRegcliente}
              onClick={clienteRegistrado}
            >
              ¿Cliente Ya Registrado?
            </button>
          </section>
          <section>
            <button
              type="button"
              className={style.botonRegcliente}
              onClick={romperSesion}
            >
              Cerrar Sesión
            </button>
          </section>
        </section>
      </header>
      <section className={style.contenedorGeneral}>
        <section className={style.contenedorInicio}>
          <form onSubmit={onSubmit}>
            <section className={style.contenedorFormulario}>
              <section className={style.contenedorInputs}>
                <h1 className={style.titulo}>Registrar Un Nuevo Cliente</h1>
                <label className={style.label} htmlFor="Nombre">
                  Nombre del Cliente (5 Caracteres Minimo)
                </label>
                <input
                  className={style.input}
                  {...register("nombre", {
                    required: {
                      value: true,
                      message: "Debe Introducir un Nombre",
                    },
                    minLength: {
                      value: 5,
                      message:
                        "El Nombre Ingresado Debe Tener Como Minimo 5 Caracteres",
                    },
                  })}
                  type="text"
                  id="Nombre"
                  placeholder="Ingrese el Nombre del Cliente"
                  disabled={enviando}
                />
                {errors.nombre && (
                  <p className={style.errorInput}>{errors.nombre.message}</p>
                )}
                <label className={style.label} htmlFor="Apellido">
                  Apellido del Cliente (5 Caracteres Minimo)
                </label>
                <input
                  className={style.input}
                  {...register("apellido", {
                    required: {
                      value: true,
                      message: "Debe Ingresar un Apellido",
                    },
                    minLength: {
                      value: 5,
                      message:
                        "El Apellido Debe Tener Como Minimo 5 Caracteres",
                    },
                  })}
                  type="text"
                  id="Apellido"
                  placeholder="Ingrese el Apellido del Cliente"
                  disabled={enviando}
                />
                {errors.apellido && (
                  <p className={style.errorInput}>{errors.apellido.message}</p>
                )}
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
                    disabled={enviando}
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
                    onPaste={manejarPegadoNumerico("cedula", 8)}
                    disabled={enviando}
                  />
                </section>
                {errors.cedula && (
                  <p className={style.errorInput}>{errors.cedula.message}</p>
                )}
                {swicth && (
                  <p
                    className={style.errorInput}
                    style={{
                      textAlign: "center",
                      marginBottom: "0.5rem",
                      color: "#000000",
                      borderRadius: "1rem",
                      fontWeight: "773",
                      outline: "0.2rem dashed #ed143d",
                      background: "rgb(255, 238, 17)",
                    }}
                  >
                    {mensajeErrorBase}
                  </p>
                )}

                <label className={style.label} htmlFor="Telefono">
                  Nro de Telefono del Cliente: (11 Caracteres Min - Max)
                </label>
                <input
                  className={style.input}
                  {...register("telefono", {
                    required: {
                      value: true,
                      message: "Debe Introducir un Numero de Tenefono",
                    },
                    validate: (valor) =>
                      Number(valor) >= 0 || "No Se Permiten Números Negativos",
                    pattern: {
                      value: /^\d{11}$/,
                      message:
                        "El Numero de telefono debe tener 11 Caracteres Numericos",
                    },
                  })}
                  type="number"
                  min="0"
                  step="1"
                  id="Telefono"
                  placeholder="Ejem: 04129999999"
                  onKeyDown={bloquearTeclasNegativas}
                  onPaste={manejarPegadoNumerico("telefono", 11)}
                  disabled={enviando}
                />
                {errors.telefono && (
                  <p className={style.errorInput}>{errors.telefono.message}</p>
                )}
                <section className={style.contenedorBotonFormulario}>
                  <button
                    type="submit"
                    className={style.btnEnviar}
                    disabled={enviando}
                  >
                    {enviando ? "Registrando..." : "Registrar"}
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

const RegistroDeCliente = () => {
  return (
    <Suspense fallback={<section className={style.body}>Cargando...</section>}>
      <RegistroDeClienteContenido />
    </Suspense>
  );
};

export default RegistroDeCliente;
