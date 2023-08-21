import React from "react";
import Image from "next/image";
import stylesModal from "../../app/facturar/styles-facturar.module.css";

const VentanaModalEliminar = ({
  estadoModalEliminar,
  setEstadoModalEliminar,
  setMostrarModalEliminar,
  onSubmit
}) => {
  const manejadorInformacionEliminar = (valor) => {
    onSubmit(valor);
      setEstadoModalEliminar(false);
  };

  return estadoModalEliminar ? (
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
              "rgb(0, 0, 0) 0.5rem 0.5rem 1rem, rgb(0, 0, 0) -0.5em -0.5rem 1rem",
            width: "64vw",
            height: "20vh",
            overflowY: "hidden",
            overflowX: "hidden",
          }}
        >
          <section className={stylesModal.modalCabezera}>
            <h1 className={stylesModal.tituloModal}>
              ¿Está seguro de que desea eliminar este producto?
            </h1>
          </section>
          <button
            type="button"
            className={stylesModal.botonCierre}
            style={{
              alignItems: "center",
              justifyContent: "center",
              display: "flex",
              border: "2px solid #000000",
              background: "#ff0000",
            }}
            onClick={() => {
              setMostrarModalEliminar(false);
              setTimeout(() => {
                setEstadoModalEliminar(false);
              }, 500);
            }}
          >
            <Image
              width={20}
              height={20}
              alt="x-square.svg"
              src="/IMG/SVG/x-square.svg"
            />
          </button>
          <section style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
            <button
              onClick={() => manejadorInformacionEliminar("Si")}
              className={stylesModal.botonFactura}
              style={{
                width: "10rem",
                background: "#06b606",
                marginBottom: "0",
                marginTop: "0",
                boxShadow: "0px 0px 0.7rem 0 #000000",
              }}
            >
              Sí
            </button>
            <button
              onClick={() => manejadorInformacionEliminar("No")}
              className={stylesModal.botonFactura}
              style={{
                width: "10rem",
                background: "#d31d10",
                marginBottom: "0",
                marginTop: "0",
                boxShadow: "0px 0px 0.7rem 0 #000000",
              }}
            >
              No
            </button>
          </section>
        </section>
      </section>
    </form>
  ) : null;
};

export default VentanaModalEliminar;