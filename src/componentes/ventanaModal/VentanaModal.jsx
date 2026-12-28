"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import stylesModal from "../../app/facturar/styles-facturar.module.css";
import styleInputs from "../../app/cliente-registrado/styles-clienteregistrado.module.css";

const sanitizarDecimal = (texto) => {
  const soloPermitidos = String(texto ?? "").replace(/[^0-9.]/g, "");
  const partes = soloPermitidos.split(".");
  const entero = (partes[0] || "").slice(0, 5);
  if (partes.length === 1) {
    return entero;
  }
  const decimales = (partes[1] || "").slice(0, 2);
  return `${entero}.${decimales}`;
};

const VentanaModal = ({
  estadoModal,
  modificadorEstadoModal,
  onSubmit,
  mostrarModal,
  setMostrarModal,
}) => {
  const [nombreProducto, setNombreProducto] = useState("X Producto");
  const [precioProducto, setPrecioProducto] = useState(0);
  const [nombreImagen, setNombreImagen] = useState("/PatronMas.png");
  const [imagen, setImagen] = useState(null);
  const [imagenAgregada, setImagenAgregada] = useState("");
  const [enviando, setEnviando] = useState(false);

  const timeoutRef = useRef(null);
  const blobUrlRef = useRef("");

  const liberarBlobActual = () => {
    if (blobUrlRef.current && blobUrlRef.current.startsWith("blob:")) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = "";
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      liberarBlobActual();
    };
  }, []);

  const limpiarEstadoModal = () => {
    liberarBlobActual();
    setNombreProducto("X Producto");
    setPrecioProducto(0);
    setImagen(null);
    setImagenAgregada("");
    setNombreImagen("/PatronMas.png");
  };

  const cerrarModalConAnimacion = () => {
    if (enviando) return;
    if (typeof setMostrarModal === "function") {
      setMostrarModal(false);
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      if (typeof modificadorEstadoModal === "function") {
        modificadorEstadoModal(false);
      }
    }, 300);
  };

  const manejadorInformacion = async (event) => {
    event.preventDefault();
    if (enviando) return;

    const nombreFinal =
      nombreProducto && nombreProducto.trim() !== ""
        ? nombreProducto.trim()
        : "X Producto";
    const precioNum = Number(precioProducto);
    const precioFinal =
      Number.isFinite(precioNum) && precioNum >= 0 ? precioNum : 0;

    setEnviando(true);
    try {
      if (typeof onSubmit === "function") {
        await onSubmit(nombreFinal, precioFinal, imagen, nombreImagen, "");
      }
      limpiarEstadoModal();
      if (typeof setMostrarModal === "function") {
        setMostrarModal(false);
      }
      if (typeof modificadorEstadoModal === "function") {
        modificadorEstadoModal(false);
      }
    } finally {
      setEnviando(false);
    }
  };

  const cambiarNombre = (event) => {
    const { value, scrollHeight } = event.target;
    event.target.style.height = "auto";
    if (scrollHeight > 0) {
      event.target.style.height = `${scrollHeight}px`;
    }
    setNombreProducto(value);
  };

  const bloquearTeclasNegativas = (event) => {
    if (["-", "+", "e", "E"].includes(event.key)) {
      event.preventDefault();
    }
  };

  const cambiarPrecio = (event) => {
    const { value } = event.target;
    if (value === "") {
      setPrecioProducto(0);
      return;
    }
    const formateado = sanitizarDecimal(value).slice(0, 7);
    if (formateado !== value) {
      event.target.value = formateado;
    }
    const numero = parseFloat(formateado);
    if (!Number.isNaN(numero) && numero >= 0) {
      setPrecioProducto(numero);
    } else if (formateado === "") {
      setPrecioProducto(0);
    }
  };

  const manejarPegadoPrecio = (event) => {
    const textoPegado = event.clipboardData?.getData("text") ?? "";
    const limpio = sanitizarDecimal(textoPegado).slice(0, 7);
    event.preventDefault();
    if (!limpio) return;
    const numero = parseFloat(limpio);
    if (!Number.isNaN(numero) && numero >= 0) {
      event.target.value = limpio;
      setPrecioProducto(numero);
    }
  };

  const obtenerImagen = (event) => {
    const archivo = event.target.files?.[0];
    if (!archivo) return;

    liberarBlobActual();

    const nombreImage = archivo.name;
    setImagen(archivo);
    setNombreImagen(nombreImage);

    const urlVistaPrevia = URL.createObjectURL(archivo);
    blobUrlRef.current = urlVistaPrevia;
    setImagenAgregada(urlVistaPrevia);
  };

  if (!estadoModal) return null;

  const srcVistaPrevia = imagenAgregada || "/PatronMas.png";
  const esBlob = srcVistaPrevia.startsWith("blob:");

  return (
    <form method="POST" onSubmit={manejadorInformacion}>
      <section
        className={`${stylesModal.contenedorModal} ${
          mostrarModal ? stylesModal.open : stylesModal.close
        }`}
      >
        <section
          className={`${stylesModal.contenedorInternoModal} ${
            mostrarModal ? stylesModal.open : stylesModal.close
          }`}
          style={{
            boxShadow:
              "#eeeeee36 0.5rem 0.5rem 1rem, #eeeeee36 -0.5em -0.5rem 1rem",
            width: "100vw",
            maxWidth: "920px",
            overflow: "hidden",
          }}
        >
          <section
            className={stylesModal.modalCabezera}
            style={{ margin: "0 0 10px 0" }}
          >
            <h1 className={stylesModal.tituloModal}>Registro de Producto</h1>
          </section>
          <button
            type="button"
            className={stylesModal.botonCierre}
            style={{
              alignItems: "center",
              justifyContent: "center",
              display: "flex",
              border: "2px solid #eeeeee",
            }}
            onClick={cerrarModalConAnimacion}
            disabled={enviando}
          >
            <Image
              width={20}
              height={20}
              alt="x-square.svg"
              src="/IMG/SVG/x-square.svg"
            />
          </button>
          <section style={{ display: "flex", flexDirection: "column" }}>
            <label
              className={styleInputs.label}
              style={{
                width: "14rem",
                boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
              }}
              htmlFor="Nombre"
            >
              Nombre de Producto
            </label>
            <input
              type="text"
              className={styleInputs.input}
              id="Nombre"
              style={{
                boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
                height: "45px",
                width: "100%",
                maxWidth: "26%",
                overflow: "hidden",
                transition: "height 0.2s ease-out",
              }}
              maxLength={20}
              placeholder="Nombre del Nuevo Producto"
              onInput={cambiarNombre}
            />
            <label
              className={styleInputs.label}
              style={{
                width: "14rem",
                boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
              }}
              htmlFor="Precio"
            >
              Precio del Producto
            </label>
            <section
              style={{
                display: "flex",
                columnGap: "1rem",
                marginBottom: "7px",
              }}
            >
              <input
                className={styleInputs.input}
                style={{
                  boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
                  width: "100%",
                }}
                placeholder="Precio del Nuevo Producto"
                id="Precio"
                min="0"
                step="any"
                maxLength={7}
                onKeyDown={bloquearTeclasNegativas}
                onPaste={manejarPegadoPrecio}
                onChange={cambiarPrecio}
                type="number"
              />
              <input
                className={styleInputs.input}
                value="US$"
                style={{
                  height: "3rem",
                  boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
                  width: "100%",
                  maxWidth: "10%",
                  pointerEvents: "none",
                  textAlign: "center",
                }}
                readOnly
              />
            </section>
            <section className={stylesModal.contenedorModalImagen}>
              <section className={stylesModal.contenedorInternoImagen}>
                <section
                  className={`${stylesModal.modalCabezera} ${stylesModal.modalCabezeraEditado}`}
                >
                  <h1 className={stylesModal.tituloModal}>
                    {nombreImagen
                      ? `Nombre de la Imagen Seleccionada: ${nombreImagen}`
                      : "Seleccione Una Imagen Para el Producto: Imagen Por Defecto."}
                  </h1>
                </section>
                <Image
                  src={srcVistaPrevia}
                  alt={nombreImagen || "PatronMas.png"}
                  title={nombreImagen || "Imagen Por Defecto"}
                  width={350}
                  height={350}
                  unoptimized={esBlob}
                  style={{
                    width: "100%",
                    maxWidth: "350px",
                    height: "auto",
                    borderRadius: "0.5rem",
                    boxShadow:
                      "#eeeeee17 0.5rem 0.5rem 1rem, #eeeeee17 -0.5em -0.5rem 1rem",
                    marginBottom: "10px",
                  }}
                />
                <section
                  className={`${stylesModal.modalCabezera} ${stylesModal.modalCabezeraEditadoDos}`}
                >
                  <p className={stylesModal.textoImagenTitulo}>
                    El Tamano Apropiado Para la Imagen Debe Ser 200 x 200
                    Pixeles
                  </p>
                  <label
                    className={stylesModal.botonFactura}
                    style={{
                      width: "20rem",
                      maxWidth: "100%",
                      boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
                    }}
                    htmlFor="Imagen"
                  >
                    Seleccionar Una Imagen
                  </label>
                  <input
                    accept=".png, .apng, .gif, .jpg, .jpeg, .svg"
                    className={styleInputs.input}
                    style={{
                      display: "none",
                    }}
                    onChange={obtenerImagen}
                    id="Imagen"
                    type="file"
                  />
                </section>
              </section>
            </section>
            <section style={{ display: "flex", justifyContent: "center" }}>
              <button
                type="submit"
                className={stylesModal.botonFactura}
                disabled={enviando}
                style={{
                  width: "27rem",
                  margin: "1rem 0",
                  maxWidth: "100%",
                  marginBottom: "0",
                  boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
                }}
              >
                {enviando ? "Agregando..." : "Agregar Nuevo Producto"}
              </button>
            </section>
          </section>
        </section>
      </section>
    </form>
  );
};

export default VentanaModal;
