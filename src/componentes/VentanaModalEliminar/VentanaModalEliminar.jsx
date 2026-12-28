"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import stylesModal from "../../app/facturar/styles-facturar.module.css";
import styleInputs from "../../app/cliente-registrado/styles-clienteregistrado.module.css";

const VentanaModalEliminar = ({
  estadoModalEliminar,
  setEstadoModalEliminar,
  mostrarModalEliminar,
  setMostrarModalEliminar,
  onSubmit,
  indiceEliminar,
}) => {
  const [enviando, setEnviando] = useState(false);
  const [animarAbierto, setAnimarAbierto] = useState(false);
  const timeoutRef = useRef(null);
  const aperturaRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (aperturaRef.current) {
        clearTimeout(aperturaRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (aperturaRef.current) {
      clearTimeout(aperturaRef.current);
    }

    if (estadoModalEliminar) {
      setAnimarAbierto(false);
      aperturaRef.current = setTimeout(() => {
        setAnimarAbierto(true);
        if (typeof setMostrarModalEliminar === "function") {
          setMostrarModalEliminar(true);
        }
      }, 15);
    } else {
      setAnimarAbierto(false);
    }
  }, [estadoModalEliminar, setMostrarModalEliminar]);

  const cerrarModal = () => {
    if (enviando) return;
    setAnimarAbierto(false);
    if (typeof setMostrarModalEliminar === "function") {
      setMostrarModalEliminar(false);
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      if (typeof setEstadoModalEliminar === "function") {
        setEstadoModalEliminar(false);
      }
    }, 500);
  };

  const manejadorInformacionEliminar = async (valor) => {
    if (enviando) return;
    setEnviando(true);
    try {
      if (typeof onSubmit === "function") {
        await onSubmit(valor, indiceEliminar);
      }
      setAnimarAbierto(false);
      if (typeof setMostrarModalEliminar === "function") {
        setMostrarModalEliminar(false);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        if (typeof setEstadoModalEliminar === "function") {
          setEstadoModalEliminar(false);
        }
      }, 500);
    } finally {
      setEnviando(false);
    }
  };

  if (!estadoModalEliminar) return null;

  const claseEstado =
    animarAbierto && mostrarModalEliminar !== false
      ? stylesModal.open
      : stylesModal.close;

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <section className={`${stylesModal.contenedorModal} ${claseEstado}`}>
        <section
          className={`${stylesModal.contenedorInternoModal} ${claseEstado}`}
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
            <h1 className={stylesModal.tituloModal}>
              ¿Está Seguro de Que Desea Eliminar Este Producto?
            </h1>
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
            onClick={cerrarModal}
            disabled={enviando}
          >
            <Image
              width={20}
              height={20}
              alt="x-square.svg"
              src="/IMG/SVG/x-square.svg"
            />
          </button>
          <section
            className={stylesModal.contenedorModalImagen}
            style={{ marginTop: "0.5rem" }}
          >
            <section
              className={stylesModal.contenedorInternoImagen}
              style={{ flexDirection: "column", gap: "1rem" }}
            >
              <section
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1rem",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                }}
              >
                <button
                  type="button"
                  onClick={() => manejadorInformacionEliminar("Si")}
                  className={`${stylesModal.botonFactura} ${styleInputs.boton || ""}`}
                  disabled={enviando}
                  style={{
                    width: "14rem",
                    maxWidth: "100%",
                    background: "#06b606",
                    marginBottom: "0",
                    marginTop: "0",
                    color: "#eeeeee",
                    boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
                  }}
                >
                  {enviando ? "Eliminando..." : "Sí"}
                </button>
                <button
                  type="button"
                  onClick={() => manejadorInformacionEliminar("No")}
                  className={`${stylesModal.botonFactura} ${styleInputs.boton || ""}`}
                  disabled={enviando}
                  style={{
                    width: "14rem",
                    maxWidth: "100%",
                    background: "#d31d10",
                    marginBottom: "0",
                    marginTop: "0",
                    color: "#eeeeee",
                    boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
                  }}
                >
                  No
                </button>
              </section>
              <section
                style={{
                  marginTop: "0.5rem",
                  paddingTop: "0.75rem",
                  borderTop: "1px solid #eeeeee",
                  width: "100%",
                }}
              >
                <h4
                  style={{
                    color: "#eeeeeeab",
                    fontSize: "1.1rem",
                    marginTop: ".5rem",
                    fontStyle: "italic",
                    textAlign: "justify",
                  }}
                >
                  Nota: Cada Vez Deseé Que Eliminar un Producto el Código de
                  Este Desaparecerá Para Siempre y Al Crear Otro Se Autogenerara
                  Otro Nuevo.
                </h4>
                <h4
                  style={{
                    color: "#eeeeeeab",
                    fontSize: "1.1rem",
                    marginTop: ".5rem",
                    fontStyle: "italic",
                    textAlign: "justify",
                  }}
                >
                  Se Le Agradece Eliminar Productos Desde Arriba Para Abajo, Ya
                  Que Estos Estan En Un Orden Inverso.
                </h4>
              </section>
            </section>
          </section>
        </section>
      </section>
    </form>
  );
};

export default VentanaModalEliminar;
