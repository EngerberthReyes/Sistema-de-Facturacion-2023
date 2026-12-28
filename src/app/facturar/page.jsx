"use client";

import Image from "next/image";
import styles from "../../app/facturar/styles-facturar.module.css";
import Reloj from "@/componentes/fecha/Fecha.jsx";
import VentanaModal from "@/componentes/ventanaModal/VentanaModal.jsx";
import VentanaModalEliminar from "@/componentes/VentanaModalEliminar/VentanaModalEliminar.jsx";
import CrearProducto from "@/componentes/crearNuevosProductos/CrearProducto.jsx";
import ElementosTabla from "@/componentes/crearElementosTabla/elementosTabla.jsx";
import MetodoPago from "@/componentes/metodoPago/metodoPago.jsx";
import React, { Suspense, useState, useEffect, useRef, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { fetch } from "@/services/fetch.js";

const CLAVE_USUARIO_ACTUAL = "usuario_actual";
const CLAVE_CLIENTES_LOCAL = "clientes_local";
const CLAVE_PRODUCTOS_LOCAL = "productos_local";
const LOCALE_FORMATO_CEDULA = "es-VE";
const TASA_IVA = 0.16;

const CODIGOS_ESTATICOS = new Set([
  "Code-01",
  "Code-02",
  "Code-03",
  "Code-04",
  "Code-05",
  "Code-06",
  "Code-07",
  "Code-08",
]);

const obtenerNombreUsuarioSeguro = (param) => {
  if (!param) {
    if (typeof window !== "undefined") {
      try {
        const guardado = JSON.parse(
          window.localStorage.getItem(CLAVE_USUARIO_ACTUAL) || "null",
        );
        if (guardado?.nombre_de_usuario) {
          return String(guardado.nombre_de_usuario).trim();
        }
      } catch {}
    }
    return "";
  }

  try {
    const decodificado = decodeURIComponent(param);
    const parseado = JSON.parse(decodificado);
    if (typeof parseado === "string") {
      return parseado.replace(/["']/g, "").trim();
    }
    if (parseado?.nombre_de_usuario) {
      return String(parseado.nombre_de_usuario).replace(/["']/g, "").trim();
    }
    return decodificado.replace(/["']/g, "").trim();
  } catch {
    return String(param).replace(/["']/g, "").trim();
  }
};

const obtenerCedulaClienteSegura = (param) => {
  if (!param) {
    return { cedula: "", documentacion: "V", nombre: "", apellido: "" };
  }

  try {
    const decodificado = decodeURIComponent(param);
    const parseado = JSON.parse(decodificado);
    return {
      cedula: parseado?.cedula ?? "",
      documentacion: parseado?.documentacion ?? "V",
      nombre: parseado?.nombre ?? "",
      apellido: parseado?.apellido ?? "",
    };
  } catch {
    return { cedula: "", documentacion: "V", nombre: "", apellido: "" };
  }
};

const leerArrayLocal = (clave) => {
  if (typeof window === "undefined") return [];
  try {
    const datos = JSON.parse(window.localStorage.getItem(clave) || "[]");
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
};

const guardarProductoLocal = (producto) => {
  if (typeof window === "undefined") return;
  const actuales = leerArrayLocal(CLAVE_PRODUCTOS_LOCAL);
  actuales.push(producto);
  window.localStorage.setItem(CLAVE_PRODUCTOS_LOCAL, JSON.stringify(actuales));
};

const eliminarProductoLocalPorCodigo = (codigo) => {
  if (typeof window === "undefined") return;
  const actuales = leerArrayLocal(CLAVE_PRODUCTOS_LOCAL);
  const filtrados = actuales.filter(
    (item) =>
      `Code-${item.codigo}` !== codigo &&
      String(item.codigo) !== String(codigo),
  );
  window.localStorage.setItem(CLAVE_PRODUCTOS_LOCAL, JSON.stringify(filtrados));
};

const fetchConTimeout = (opciones, ms = 6000) => {
  const peticion = fetch({ timeoutMs: ms, ...opciones });
  const limite = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Tiempo de espera agotado")), ms),
  );
  return Promise.race([peticion, limite]);
};

const normalizarCodigoNumerico = (codigo) => {
  const match = String(codigo || "").match(/(\d+)/);
  return match ? Number(match[1]) : 0;
};

const FacturarContenido = () => {
  const enrutador = useRouter();
  const enrutadorValor = useSearchParams();

  const [menuAbierto, setMenuAbierto] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuAbierto) return;

    const manejarEscape = (e) => {
      if (e.key === "Escape") {
        setMenuAbierto(false);
      }
    };

    const manejarClicFuera = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuAbierto(false);
      }
    };

    document.addEventListener("keydown", manejarEscape);
    document.addEventListener("mousedown", manejarClicFuera);

    return () => {
      document.removeEventListener("keydown", manejarEscape);
      document.removeEventListener("mousedown", manejarClicFuera);
    };
  }, [menuAbierto]);

  const rawNombreUsuario = enrutadorValor.get("nombredeusuario");
  const nombreDeUsuario = obtenerNombreUsuarioSeguro(rawNombreUsuario);

  const rawCedulaCliente = enrutadorValor.get("cedulacliente");
  const cedulaClienteDecodificado =
    obtenerCedulaClienteSegura(rawCedulaCliente);

  const cedulaNumericaRaw = Number(cedulaClienteDecodificado.cedula);
  const cedulaDeCliente =
    Number.isFinite(cedulaNumericaRaw) && cedulaNumericaRaw > 0
      ? cedulaNumericaRaw.toLocaleString(LOCALE_FORMATO_CEDULA)
      : "";
  const tipoDocumentacion = cedulaClienteDecodificado.documentacion || "V";
  const nombreDelUsuario = cedulaClienteDecodificado.nombre || "";

  const [nombreCliente, setNombreCliente] = useState(
    cedulaClienteDecodificado.nombre || "",
  );
  const [apellidoCliente, setApellidoCliente] = useState(
    cedulaClienteDecodificado.apellido || "",
  );

  useEffect(() => {
    let activo = true;
    const cedulaObjetivo = Number(cedulaClienteDecodificado.cedula);

    const buscarClienteEnLista = (lista) => {
      if (!Array.isArray(lista) || !cedulaObjetivo) return null;
      return (
        lista.find(
          (item) => Number(item.cedula_de_cliente) === cedulaObjetivo,
        ) || null
      );
    };

    (async () => {
      try {
        const resp = await fetchConTimeout({
          url: "/API/cliente",
        });
        if (activo && Array.isArray(resp?.results)) {
          const clienteEncontrado = buscarClienteEnLista(resp.results);
          if (clienteEncontrado) {
            setNombreCliente(clienteEncontrado.nombre || "");
            setApellidoCliente(clienteEncontrado.apellido || "");
            return;
          }
        }
      } catch {}

      if (activo) {
        const clientesLocales = leerArrayLocal(CLAVE_CLIENTES_LOCAL);
        const clienteLocal = buscarClienteEnLista(clientesLocales);
        if (clienteLocal) {
          setNombreCliente(clienteLocal.nombre || "");
          setApellidoCliente(clienteLocal.apellido || "");
        }
      }
    })();

    return () => {
      activo = false;
    };
  }, [cedulaClienteDecodificado.cedula]);

  const volverRegistroCliente = () => {
    enrutador.push(
      `/cliente-registrado?nombredeusuario=${encodeURIComponent(
        JSON.stringify(nombreDeUsuario || nombreDelUsuario),
      )}`,
    );
  };

  const destruirSesion = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(CLAVE_USUARIO_ACTUAL);
    }
    enrutador.push("/");
  };

  const [elementos, setElementos] = useState([]);
  const [contador] = useState("01");

  const agregarElemento = (event) => {
    const nombreElemento = event.currentTarget.getAttribute("data-nombre");
    const codigoElemento = event.currentTarget.getAttribute("data-codigo");
    const precioElemento = Number(
      event.currentTarget.getAttribute("data-precio"),
    );

    if (
      !nombreElemento ||
      !codigoElemento ||
      !Number.isFinite(precioElemento)
    ) {
      return;
    }

    const elementoExistenteIndex = elementos.findIndex(
      (elemento) =>
        elemento.nombre === nombreElemento &&
        elemento.codigo === codigoElemento,
    );

    if (elementoExistenteIndex !== -1) {
      const elementosActualizados = [...elementos];
      const cantidadExistente = Number(
        elementosActualizados[elementoExistenteIndex].cantidad,
      );
      const precioExistente = Number(
        elementosActualizados[elementoExistenteIndex].precio,
      );
      const nuevaCantidad = cantidadExistente + Number(contador);

      elementosActualizados[elementoExistenteIndex] = {
        ...elementosActualizados[elementoExistenteIndex],
        precio: precioExistente + precioElemento,
        cantidad:
          nuevaCantidad < 10 ? `0${nuevaCantidad}` : nuevaCantidad.toString(),
      };
      setElementos(elementosActualizados);
    } else {
      setElementos([
        ...elementos,
        {
          nombre: nombreElemento,
          cantidad: contador,
          codigo: codigoElemento,
          precio: precioElemento,
        },
      ]);
    }
  };

  const decrementarCantidad = (index) => {
    const nuevosElementos = elementos.map((elemento, i) => {
      if (i === index) {
        if (elemento.cantidad === "01") {
          return elemento;
        }
        const cantidadActual = Number(elemento.cantidad);
        const precioUnitario = Number(elemento.precio) / cantidadActual;
        const nuevaCantidadNum = Math.max(cantidadActual - 1, 1);

        return {
          ...elemento,
          cantidad: nuevaCantidadNum.toString().padStart(2, "0"),
          precio: precioUnitario * nuevaCantidadNum,
        };
      }
      return elemento;
    });

    setElementos(nuevosElementos);
  };

  const incrementarCantidad = (index) => {
    const nuevosElementos = elementos.map((elemento, i) => {
      if (i === index) {
        const cantidadActual = Number(elemento.cantidad);
        const nuevaCantidadNum = cantidadActual + 1;
        const precioUnitario = Number(elemento.precio) / cantidadActual;

        return {
          ...elemento,
          cantidad:
            nuevaCantidadNum < 10
              ? nuevaCantidadNum.toString().padStart(2, "0")
              : nuevaCantidadNum.toString(),
          precio: precioUnitario * nuevaCantidadNum,
        };
      }
      return elemento;
    });

    setElementos(nuevosElementos);
  };

  const [filtroBusqueda, setFiltroBusqueda] = useState("");

  useEffect(() => {
    const manejarBusqueda = (event) => {
      if (!event.target?.matches?.("#buscador")) return;
      if (event.key === "Escape") {
        event.target.value = "";
      }
      setFiltroBusqueda(String(event.target.value || "").toLowerCase());
    };

    document.addEventListener("keyup", manejarBusqueda);
    return () => {
      document.removeEventListener("keyup", manejarBusqueda);
    };
  }, []);

  useEffect(() => {
    const productos = document.querySelectorAll(".producto");
    productos.forEach((elementoProducto) => {
      const coincide = elementoProducto.textContent
        .toLowerCase()
        .includes(filtroBusqueda);
      elementoProducto.classList.toggle(styles.desaparecer, !coincide);
    });
  }, [filtroBusqueda]);

  const quitarProducto = (index) => {
    const nuevosElementos = [...elementos];
    nuevosElementos.splice(index, 1);
    setElementos(nuevosElementos);
  };

  const [estadoModal, setEstadoModal] = useState(false);
  const [mostrarModal, setMostrarModal] = useState(false);

  const palancaModal = () => {
    setEstadoModal(!estadoModal);
    setTimeout(() => {
      setMostrarModal(!mostrarModal);
    }, 1);
  };

  const [estadoModalEliminar, setEstadoModalEliminar] = useState(false);
  const [mostrarModalEliminar, setMostrarModalEliminar] = useState(false);

  const [agregarProductos, setAgregarProductos] = useState([]);
  const [productosInvertidos, setProductosInvertidos] = useState([]);
  const [codigoActual, setCodigoActual] = useState(9);
  const [codigoEliminar, setCodigoEliminar] = useState("");
  const [indiceEliminar, setIndiceEliminar] = useState(null);
  const [errorProducto, setErrorProducto] = useState("");

  useEffect(() => {
    let activo = true;

    const actualizarSiguienteCodigo = (lista) => {
      const codigosBase = [1, 2, 3, 4, 5, 6, 7, 8];
      const codigosLista = Array.isArray(lista)
        ? lista.map((p) => normalizarCodigoNumerico(p?.codigo))
        : [];
      const maxCodigo = Math.max(...codigosBase, ...codigosLista, 8);
      setCodigoActual(maxCodigo + 1);
    };

    (async () => {
      try {
        const resp = await fetchConTimeout(
          { url: "/API/producto", timeoutMs: 6000 },
          6000,
        );
        if (activo && Array.isArray(resp?.results)) {
          const dinamicos = resp.results
            .filter(
              (item) =>
                !CODIGOS_ESTATICOS.has(String(item?.codigo || "").trim()),
            )
            .map((item, idx) => {
              const num = normalizarCodigoNumerico(item.codigo) || 9 + idx;
              return {
                nombre: item.nombre_de_producto,
                precio: Number(item.precio_de_producto),
                codigo: String(num).padStart(2, "0"),
                codigoCompleto: item.codigo,
                imagen: item.url_imagen || "/PatronMas.png",
                nombreImagen: item.url_imagen || "/PatronMas.png",
              };
            });
          setAgregarProductos(dinamicos);
          actualizarSiguienteCodigo(resp.results);
          return;
        }
      } catch {}

      if (activo) {
        const productosGuardados = leerArrayLocal(CLAVE_PRODUCTOS_LOCAL);
        setAgregarProductos(productosGuardados);
        actualizarSiguienteCodigo(productosGuardados);
      }
    })();

    return () => {
      activo = false;
    };
  }, []);

  const palancaModalEliminar = (codigoProducto = "", indexProducto = null) => {
    if (codigoProducto) {
      setCodigoEliminar(codigoProducto);
    }
    if (typeof indexProducto === "number") {
      setIndiceEliminar(indexProducto);
    }
    setEstadoModalEliminar(true);
    setMostrarModalEliminar(true);
  };

  const generarNuevoCodigo = () => {
    const codigoFormateado = String(codigoActual).padStart(2, "0");
    setCodigoActual((prev) => prev + 1);
    return codigoFormateado;
  };

  const agregarInformacionModal = async (
    nombreProducto,
    precioProducto,
    imagen,
    nombreImagen,
  ) => {
    setErrorProducto("");
    const codigoGenerado = generarNuevoCodigo();
    const codigoCompleto = `Code-${codigoGenerado}`;

    const tieneArchivo = typeof File !== "undefined" && imagen instanceof File;

    let payloadBody;
    let urlImagenOptimista = "/PatronMas.png";

    if (tieneArchivo) {
      const formData = new FormData();
      formData.append("codigo", codigoCompleto);
      formData.append("nombreProducto", nombreProducto);
      formData.append("precioProducto", String(precioProducto));
      formData.append("file", imagen);
      payloadBody = formData;
    } else {
      const limpio = String(nombreImagen || "")
        .replace(/^\/+/, "")
        .trim();
      urlImagenOptimista =
        !limpio || limpio === "PatronMas.png"
          ? "/PatronMas.png"
          : `/IMG/Productos-Img/${limpio}`;

      payloadBody = {
        codigo: codigoCompleto,
        nombreProducto,
        precioProducto,
        nombreImagen: urlImagenOptimista,
      };
    }

    try {
      const resp = await fetchConTimeout(
        {
          url: "/API/producto",
          method: "POST",
          body: payloadBody,
          timeoutMs: 8000,
        },
        8000,
      );

      if (resp?.error) {
        setErrorProducto(resp.error);
        return;
      }

      const urlGuardada = resp?.url_imagen || urlImagenOptimista;

      const nuevoProducto = {
        nombre: nombreProducto,
        precio: precioProducto,
        codigo: codigoGenerado,
        codigoCompleto,
        imagen: urlGuardada,
        nombreImagen: urlGuardada,
      };

      if (resp?.networkError) {
        guardarProductoLocal(nuevoProducto);
      }

      setAgregarProductos((prev) => [...prev, nuevoProducto]);
    } catch {
      const nuevoProductoLocal = {
        nombre: nombreProducto,
        precio: precioProducto,
        codigo: codigoGenerado,
        codigoCompleto,
        imagen: urlImagenOptimista,
        nombreImagen: urlImagenOptimista,
      };
      guardarProductoLocal(nuevoProductoLocal);
      setAgregarProductos((prev) => [...prev, nuevoProductoLocal]);
    }
  };

  const manejadorOrdenInverso = (index) => {
    setProductosInvertidos((elementosAnteriores) => {
      const nuevosInvertidos = [...elementosAnteriores];
      nuevosInvertidos[index] = !nuevosInvertidos[index];
      return nuevosInvertidos;
    });
  };

  const productosElementosInvertidos = [...agregarProductos].reverse();

  const quitarProductoInventario = (indexInvertido, codigoFallback = "") => {
    const itemAEliminar =
      (typeof indexInvertido === "number"
        ? productosElementosInvertidos[indexInvertido]
        : null) ||
      agregarProductos.find((item) => {
        const codItem =
          item.codigoCompleto || (item.codigo ? `Code-${item.codigo}` : "");
        return (
          codItem === codigoFallback ||
          String(item.codigo) === String(codigoFallback)
        );
      });

    if (!itemAEliminar && !codigoFallback) return;

    const claveObjetivo =
      itemAEliminar?.codigoCompleto ||
      (itemAEliminar?.codigo ? `Code-${itemAEliminar.codigo}` : codigoFallback);
    const codigoCortoObjetivo = itemAEliminar?.codigo
      ? String(itemAEliminar.codigo)
      : String(codigoFallback || "").replace(/^Code-/i, "");

    const coincideConEliminado = (cod) => {
      const codStr = String(cod || "").trim();
      if (!codStr) return false;
      const codCorto = codStr.replace(/^Code-/i, "");
      return (
        (claveObjetivo && codStr === claveObjetivo) ||
        (codigoCortoObjetivo && codCorto === codigoCortoObjetivo)
      );
    };

    const filtrados = agregarProductos.filter((item) => {
      const claveItem =
        item.codigoCompleto || (item.codigo ? `Code-${item.codigo}` : "");
      return (
        !coincideConEliminado(claveItem) && !coincideConEliminado(item.codigo)
      );
    });

    setAgregarProductos(filtrados);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        CLAVE_PRODUCTOS_LOCAL,
        JSON.stringify(filtrados),
      );
    }

    setElementos((prevElementos) =>
      prevElementos.filter((elem) => !coincideConEliminado(elem?.codigo)),
    );
  };

  const manejadorInformacionEliminar = async (valor, index) => {
    const indiceReal = typeof index === "number" ? index : indiceEliminar;
    const itemObjetivo =
      typeof indiceReal === "number"
        ? productosElementosInvertidos[indiceReal]
        : null;
    const codigoObjetivo =
      itemObjetivo?.codigoCompleto ||
      (itemObjetivo?.codigo ? `Code-${itemObjetivo.codigo}` : codigoEliminar);

    setEstadoModalEliminar(false);
    setMostrarModalEliminar(false);
    setIndiceEliminar(null);

    if (valor === "Si") {
      quitarProductoInventario(indiceReal, codigoObjetivo);

      if (codigoObjetivo) {
        try {
          const resp = await fetchConTimeout({
            url: "/API/producto",
            method: "DELETE",
            body: { codigo: codigoObjetivo },
          });
          if (resp?.error) {
            setErrorProducto(resp.error);
          }
        } catch {
          eliminarProductoLocalPorCodigo(codigoObjetivo);
        }
      }
    }
  };

  const { cantidadTotalStr, totalSinIvaStr, totalConIvaStr } = useMemo(() => {
    let sumaCant = 0;
    let sumaNeto = 0;

    for (const item of elementos) {
      sumaCant += Number(item.cantidad) || 0;
      sumaNeto += Number(item.precio) || 0;
    }

    const netoRedondeado = Number(sumaNeto.toFixed(2));
    const conIvaRedondeado = Number(
      (netoRedondeado * (1 + TASA_IVA)).toFixed(2),
    );

    return {
      cantidadTotalStr: sumaCant < 10 ? `0${sumaCant}` : String(sumaCant),
      totalSinIvaStr: netoRedondeado.toFixed(2),
      totalConIvaStr: conIvaRedondeado.toFixed(2),
    };
  }, [elementos]);

  const cedulaSinFormato = String(
    cedulaClienteDecodificado.cedula || cedulaDeCliente || "",
  ).replace(/[^\d]/g, "");
  const usuarioActivo = nombreDeUsuario || nombreDelUsuario;

  return (
    <section className={styles.body}>
      <header className={styles.header} ref={menuRef}>
        <nav className={styles.navegacion}>
          <section className={styles.navegacionContenedor}>
            <h1 className={styles.navegacionTitulo}>Facturación</h1>
            <button
              type="button"
              aria-label={
                menuAbierto ? "Cerrar menú lateral" : "Abrir menú lateral"
              }
              aria-expanded={menuAbierto}
              aria-controls="menu"
              className={
                menuAbierto
                  ? `${styles.navegacionMenu} ${styles.navegacionMenuSegundo}`
                  : styles.navegacionMenu
              }
              onClick={() => setMenuAbierto((prev) => !prev)}
            >
              <Image
                loading="eager"
                width={22}
                height={22}
                alt={menuAbierto ? "close.svg" : "menu.svg"}
                src={menuAbierto ? "/IMG/SVG/close.svg" : "/IMG/SVG/menu.svg"}
                className={
                  menuAbierto ? styles.navegacionIcono : styles.navIcon
                }
              />
            </button>
            <ul
              id="menu"
              className={`${styles.dropdown} ${
                menuAbierto ? styles.dropdownAbierto : ""
              }`}
            >
              <li className={styles.dropdownLista}>
                <button
                  type="button"
                  className={styles.botonCerrarSesion}
                  onClick={() => {
                    setMenuAbierto(false);
                    volverRegistroCliente();
                  }}
                >
                  <Image
                    loading="eager"
                    width={20}
                    height={20}
                    alt="projects.svg"
                    src="/IMG/SVG/projects.svg"
                    className={styles.dropdownIcon}
                  />
                  <span>Volver a Cliente Ya Registrado</span>
                </button>
                <button
                  type="button"
                  className={styles.botonCerrarSesion}
                  onClick={() => {
                    setMenuAbierto(false);
                    destruirSesion();
                  }}
                >
                  <Image
                    loading="eager"
                    width={20}
                    height={20}
                    alt="exit.png"
                    src="/IMG/SVG/exit.png"
                    className={styles.dropdownIcon}
                  />
                  <span>Cerrar Sesión</span>
                </button>
              </li>
            </ul>
          </section>
        </nav>
      </header>

      <section className={styles.contenedorPosteriorDatos}>
        <h2 className={styles.tituloPosterior}>Usuario: {usuarioActivo}</h2>
        <h2 className={styles.tituloPosterior}>
          Cliente: {`${nombreCliente} ${apellidoCliente}`.trim()}
        </h2>
        <h2 className={styles.tituloPosterior}>
          C.I - Cliente:{" "}
          {cedulaDeCliente
            ? `${tipoDocumentacion} - ${cedulaDeCliente}`
            : tipoDocumentacion}
        </h2>
      </section>

      <section className={styles.contenedorPosteriorFecha}>
        <h2 className={styles.tituloPosterior}>
          Establecimiento: Porfiados &reg;
        </h2>
        <Reloj />
      </section>

      {errorProducto && (
        <p className={styles.errorInput} style={{ textAlign: "center" }}>
          {errorProducto}
        </p>
      )}

      <VentanaModal
        onSubmit={agregarInformacionModal}
        estadoModal={estadoModal}
        mostrarModal={mostrarModal}
        setMostrarModal={setMostrarModal}
        modificadorEstadoModal={setEstadoModal}
      />

      <VentanaModalEliminar
        onSubmit={manejadorInformacionEliminar}
        estadoModalEliminar={estadoModalEliminar}
        setEstadoModalEliminar={setEstadoModalEliminar}
        setMostrarModalEliminar={setMostrarModalEliminar}
        indiceEliminar={indiceEliminar}
      />

      <section className={styles.contenedorPrincipal}>
        <article className={styles.productoContenedor}>
          <input
            className={`${styles.input} ${styles.contenedorPosteriorInput}`}
            id="buscador"
            type="text"
            placeholder="Buscar Productos y/o Codigo del Producto..."
          />
          <article className={styles.marcoProducto}>
            <section className="producto" onClick={palancaModal}>
              <section className={styles.gridCuadradoProductoAgregar}>
                <Image
                  loading="eager"
                  className={styles.imgProducto}
                  src="/PatronMas.png"
                  width={200}
                  height={200}
                  alt="PatronMas.png"
                />
                <p className={styles.TituloProducto}>Agregar Producto</p>
              </section>
            </section>

            <CrearProducto
              agregarElemento={agregarElemento}
              manejadorOrdenInverso={manejadorOrdenInverso}
              productosElementosInvertidos={productosElementosInvertidos}
              productosInvertidos={productosInvertidos}
              setProductosElementos={setAgregarProductos}
              quitarProductoInventario={quitarProductoInventario}
              manejadorInformacionEliminar={manejadorInformacionEliminar}
              palancaModalEliminar={palancaModalEliminar}
            />

            <section
              className="producto"
              onClick={agregarElemento}
              data-nombre="Muerte"
              data-precio="1"
              data-codigo="Code-08"
            >
              <section className={styles.gridCuadradoProducto}>
                <Image
                  loading="eager"
                  className={styles.imgProducto}
                  src="/IMG/Productos-Img/Muerte.jpg"
                  width={200}
                  height={200}
                  alt="Muerte.jpg"
                />
                <h4 className={styles.h4}>
                  Producto: <span>Muerte</span>
                </h4>
                <h4 className={styles.h4}>[Album Musical]</h4>
                <p className={styles.TituloProducto}>Disco CD [Original]</p>
                <p className={styles.TituloProducto}>
                  Precio: <span>1 US$</span>
                </p>
                <p className={styles.TituloProducto}>
                  Codigo: <span>Code-08</span>
                </p>
              </section>
            </section>

            <section
              className="producto"
              onClick={agregarElemento}
              data-nombre="Vida"
              data-precio="1"
              data-codigo="Code-07"
            >
              <section className={styles.gridCuadradoProducto}>
                <Image
                  loading="eager"
                  className={styles.imgProducto}
                  src="/IMG/Productos-Img/Vida.jpg"
                  width={200}
                  height={200}
                  alt="Vida.jpg"
                />
                <h4 className={styles.h4}>
                  Producto: <span>Vida</span>
                </h4>
                <h4 className={styles.h4}>[Album Musical]</h4>
                <p className={styles.TituloProducto}>Disco CD [Original]</p>
                <p className={styles.TituloProducto}>
                  Precio: <span>1 US$</span>
                </p>
                <p className={styles.TituloProducto}>
                  Codigo: <span>Code-07</span>
                </p>
              </section>
            </section>

            <section
              className="producto"
              onClick={agregarElemento}
              data-nombre="Porfiado"
              data-precio="40"
              data-codigo="Code-06"
            >
              <section className={styles.gridCuadradoProducto}>
                <Image
                  loading="eager"
                  className={styles.imgProducto}
                  src="/IMG/Productos-Img/Porfiado.jpg"
                  width={200}
                  height={200}
                  alt="Porfiado.jpg"
                />
                <h4 className={styles.h4}>
                  Producto: <span>Porfiado</span>
                </h4>
                <h4 className={styles.h4}>[Album Musical]</h4>
                <p className={styles.TituloProducto}>Disco Vinilo [Original]</p>
                <p className={styles.TituloProducto}>
                  Precio: <span>40 US$</span>
                </p>
                <p className={styles.TituloProducto}>
                  Codigo: <span>Code-06</span>
                </p>
              </section>
            </section>

            <section
              className="producto"
              onClick={agregarElemento}
              style={{ width: "13.3rem" }}
              data-nombre="SX Vintage ST 57 Vintage"
              data-precio="250"
              data-codigo="Code-05"
            >
              <section className={styles.gridCuadradoProducto}>
                <Image
                  loading="eager"
                  className={styles.imgProducto}
                  src="/IMG/Productos-Img/SX Vintage ST 57 Vintage.png"
                  width={200}
                  height={200}
                  alt="SX Vintage ST 57 Vintage.png"
                />
                <h4 className={styles.h4}>
                  Producto: <span>SX Vintage ST 57 Vintage</span>
                </h4>
                <p className={styles.TituloProducto}>
                  Precio: <span>250 US$</span>
                </p>
                <p className={styles.TituloProducto}>
                  Codigo: <span>Code-05</span>
                </p>
              </section>
            </section>

            <section
              className="producto"
              onClick={agregarElemento}
              data-nombre="Bateria"
              data-precio="473"
              data-codigo="Code-04"
            >
              <section className={styles.gridCuadradoProducto}>
                <Image
                  loading="eager"
                  className={styles.imgProducto}
                  src="/IMG/Productos-Img/Bateria.jpg"
                  width={200}
                  height={200}
                  alt="Bateria.jpg"
                />
                <h4 className={styles.h4}>
                  Producto: <span>Bateria</span>
                </h4>
                <p className={styles.TituloProducto}>
                  Precio: <span>473 US$</span>
                </p>
                <p className={styles.TituloProducto}>
                  Codigo: <span>Code-04</span>
                </p>
              </section>
            </section>

            <section
              className="producto"
              onClick={agregarElemento}
              data-nombre="Piano"
              data-precio="760"
              data-codigo="Code-03"
            >
              <section className={styles.gridCuadradoProducto}>
                <Image
                  loading="eager"
                  className={styles.imgProducto}
                  src="/IMG/Productos-Img/Piano.jpg"
                  width={200}
                  height={200}
                  alt="Piano.jpg"
                />
                <h4 className={styles.h4}>
                  Producto: <span>Piano</span>
                </h4>
                <h4 className={styles.h4}>[Instrumento Musical]</h4>
                <p className={styles.TituloProducto}>
                  Precio: <span>760 US$</span>
                </p>
                <p className={styles.TituloProducto}>
                  Codigo: <span>Code-03</span>
                </p>
              </section>
            </section>

            <section
              className="producto"
              onClick={agregarElemento}
              data-nombre="Microfono"
              data-precio="100"
              data-codigo="Code-02"
            >
              <section className={styles.gridCuadradoProducto}>
                <Image
                  loading="eager"
                  className={styles.imgProducto}
                  src="/IMG/Productos-Img/Microfono.jpg"
                  width={200}
                  height={200}
                  alt="Microfono.jpg"
                />
                <h4 className={styles.h4}>
                  Producto: <span>Microfono</span>
                </h4>
                <p className={styles.TituloProducto}>
                  Precio: <span>100 US$</span>
                </p>
                <p className={styles.TituloProducto}>
                  Codigo: <span>Code-02</span>
                </p>
              </section>
            </section>

            <section
              className="producto"
              onClick={agregarElemento}
              data-nombre="Trompeta"
              data-precio="820"
              data-codigo="Code-01"
            >
              <section className={styles.gridCuadradoProducto}>
                <Image
                  loading="eager"
                  className={styles.imgProducto}
                  src="/IMG/Productos-Img/Trompeta.jpg"
                  width={200}
                  height={200}
                  alt="Trompeta.jpg"
                />
                <h4 className={styles.h4}>
                  Producto: <span>Trompeta</span>
                </h4>
                <p className={styles.TituloProducto}>
                  Precio: <span>820 US$</span>
                </p>
                <p className={styles.TituloProducto}>
                  Codigo: <span>Code-01</span>
                </p>
              </section>
            </section>
          </article>
        </article>

        <article className={styles.tablaContenedor}>
          <table className={styles.table}>
            <thead>
              <tr className={styles.tr}>
                <th className={styles.th}>Codigo</th>
                <th className={styles.th}>Nombre del Producto</th>
                <th className={styles.cantidad}>Cantidad</th>
                <th className={styles.th}>Precio</th>
                <th className={styles.th}>Eliminar</th>
              </tr>
            </thead>
            <tbody>
              <ElementosTabla
                svg="/IMG/SVG/x-square.svg"
                elementos={elementos}
                incrementarCantidad={incrementarCantidad}
                decrementarCantidad={decrementarCantidad}
                quitarProducto={quitarProducto}
              />
            </tbody>
          </table>

          <MetodoPago
            elementos={elementos}
            cantidadTotal={cantidadTotalStr}
            totalSinIva={totalSinIvaStr}
            totalConIva={totalConIvaStr}
            cedulaDeCliente={cedulaSinFormato}
            nombreDeUsuario={usuarioActivo}
            tipoDocumentacion={tipoDocumentacion}
            nombreCliente={nombreCliente}
            apellidoCliente={apellidoCliente}
          />
        </article>
      </section>
    </section>
  );
};

const Facturar = () => {
  return (
    <Suspense fallback={<section className={styles.body}>Cargando...</section>}>
      <FacturarContenido />
    </Suspense>
  );
};

export default Facturar;
