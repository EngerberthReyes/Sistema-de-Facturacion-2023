"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import stylesModal from "../../app/facturar/styles-facturar.module.css";

const VentanaModalEliminar = ({
  estadoModalEliminar,
  setEstadoModalEliminar,
  setMostrarModalEliminar,
  onSubmit,
  indiceEliminar,
}) => {
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const cerrarModal = () => {
    if (typeof setMostrarModalEliminar === "function") {
      setMostrarModalEliminar(false);
    }
    timeoutRef.current = setTimeout(() => {
      if (typeof setEstadoModalEliminar === "function") {
        setEstadoModalEliminar(false);
      }
    }, 500);
  };

  const manejadorInformacionEliminar = async (valor) => {
    if (typeof onSubmit === "function") {
      await onSubmit(valor, indiceEliminar);
    }
    if (typeof setMostrarModalEliminar === "function") {
      setMostrarModalEliminar(false);
    }
    if (typeof setEstadoModalEliminar === "function") {
      setEstadoModalEliminar(false);
    }
  };

  if (!estadoModalEliminar) return null;

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <section
        className={`${stylesModal.contenedorModal} ${
          estadoModalEliminar ? stylesModal.open : stylesModal.close
        }`}
      >
        <section
          className={`${stylesModal.contenedorInternoModal} ${
            estadoModalEliminar ? stylesModal.open : stylesModal.close
          }`}
          style={{
            boxShadow:
              "#eeeeee36 0.5rem 0.5rem 1rem, #eeeeee36 -0.5em -0.5rem 1rem",
            width: "90vw",
            maxWidth: "680px",
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <section className={stylesModal.modalCabezera}>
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
              background: "#ff0000",
            }}
            onClick={cerrarModal}
          >
            <Image
              width={20}
              height={20}
              alt="x-square.svg"
              src="/IMG/SVG/x-square.svg"
            />
          </button>
          <section
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              alignItems: "center",
              justifyContent: "space-around",
            }}
          >
            <button
              type="button"
              onClick={() => manejadorInformacionEliminar("Si")}
              className={stylesModal.botonFactura}
              style={{
                width: "10rem",
                maxWidth: "100%",
                background: "#06b606",
                marginBottom: "0",
                marginTop: "0",
                color: "#eeeeee",
                boxShadow: "0px 0px 0.7rem 0 #eeeeee86",
              }}
            >
              Sí
            </button>
            <button
              type="button"
              onClick={() => manejadorInformacionEliminar("No")}
              className={stylesModal.botonFactura}
              style={{
                width: "10rem",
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
            style={{ marginTop: "1rem", borderTop: "1px solid #eeeeee" }}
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
              Nota: Cada Vez Deseé Que Eliminar un Producto el Código de Este
              Desaparecerá Para Siempre y Al Crear Otro Se Autogenerara Otro
              Nuevo.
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
              Se Le Agradece Eliminar Productos Desde Arriba Para Abajo, Ya Que
              Estos Estan En Un Orden Inverso.
            </h4>
          </section>
        </section>
      </section>
    </form>
  );
};

export default VentanaModalEliminar;
