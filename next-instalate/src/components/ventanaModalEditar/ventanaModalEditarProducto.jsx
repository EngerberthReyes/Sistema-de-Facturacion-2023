import React, { useState } from "react";
import Image from "next/image";
import stylesModalEdit from "../../app/facturar/styles-facturar.module.css";
import stylesInputsEdit from "../../app/cliente-registrado/styles-clienteregistrado.module.css";

const VentanaModalEditarProducto = ({
        estadoModalEditar,
        setEstadoModalEditar,
        nombreEditar,
        precioEditar,
        codigoEditar,
        imagenProducto,
        mostrarModalEditar,
        setMostrarModalEditar,
        setImagenEditar
}) => {
const [precioEditado, setPrecioEditado] = useState('');
    const manejadorDePrecio = (event) => {
      console.log(event.target.value)
    setPrecioEditado(event.target.value);
  };

    const [nombreImagen, setNombreImagen] = useState("");
  const [nuevaImagen, setNuevaImagen] = useState();

    const obtenerImagenNueva = (event) => {
    const archivo = event.target.files[0];
    const nombreImage = archivo.name;
    setNuevaImagen(archivo);
    setImagenEditar(false);
    setNombreImagen(nombreImage);
  };

  return estadoModalEditar ? (
      <form method="POST">
        <section className={`${stylesModalEdit.contenedorModal} ${mostrarModalEditar ? stylesModalEdit.open : stylesModalEdit.close}`}>
          <section
 className={`${stylesModalEdit.contenedorInternoModal} ${
      mostrarModalEditar ? stylesModalEdit.open : stylesModalEdit.close
    }`}
            style={{
              boxShadow:
                "rgb(0, 0, 0) 0.5rem 0.5rem 1rem, rgb(0, 0, 0) -0.5em -0.5rem 1rem",
              width: "100vw",
              height: "87vh",
              overflowY: "auto",
              overflowX: "hidden",
            }}
          >
            <section className={stylesModalEdit.modalCabezera}>
              <h1 className={stylesModalEdit.tituloModal}>Registro de Producto</h1>
            </section>
            <button
              type="button"
              className={stylesModalEdit.botonCierre}
              style={{
                alignItems: "center",
                justifyContent: "center",
                display: "flex",
                border: "2px solid #000000",
                background: "#ff0000",
              }}
  onClick={() => {
                      setMostrarModalEditar(false)
                      
    setTimeout(() => {
      setEstadoModalEditar(false);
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
            <section style={{ display: "flex", flexDirection: "column" }}>
              <label
                className={stylesInputsEdit.label}
                style={{
                  width: "14rem",
                  boxShadow: "0px 0px 0.7rem 0 #000000",
                }}
                htmlFor="Nombre"
              >
                Nombre de Producto
              </label>
              <textarea
                className={stylesInputsEdit.input}
                id="Nombre"
                htmlFor="nombre"
                style={{
                  boxShadow: "0px 0px 0.7rem 0 #000000",
                  height: "45px",
                  resize: "none",
                  width: "100%",
                  overflow: "hidden",
                  transition: "height 0.2s ease-out",
                }}
                placeholder={`El Nombre de Este Producto Actualmente es: ${nombreEditar}. Introduzca un Nuevo Nombre`}
                maxLength={50}
                minLength={9}
              ></textarea>
              <label
                className={stylesInputsEdit.label}
                style={{
                  width: "14rem",
                  boxShadow: "0px 0px 0.7rem 0 #000000",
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
                  className={stylesInputsEdit.input}
                  style={{
                    boxShadow: "0px 0px 0.7rem 0 #000000",
                    width: "100vw",
                  }}
                  placeholder={`El Precio de Este Producto Actualmente es de: ${precioEditar} US$. Introduzca un Nuevo Precio`}
                  id="Precio"
                  htmlFor="precio"
                  type="number"
                  onChange={manejadorDePrecio}
                />
                <input
                  className={stylesInputsEdit.input}
                  value="US$"
                  style={{
                    height: "3rem",
                    boxShadow: "0px 0px 0.7rem 0 #000000",
                    width: "5rem",
                    pointerEvents: "none",
                    textAlign: "center",
                  }}
                  readOnly
                />
              </section>
              <section
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "auto",
                }}
              >
                <section
                  style={{
                    borderRadius: "0.5rem",
                    display: "flex",
                    padding: "1rem",
                    width: "87.6vw",

                    justifyContent: "center",
                    flexDirection: "column",
                    boxShadow: "0px 0px 0.7rem 0 #000000",
                    alignItems: "center",
                  }}
                >
                  <section
                    className={stylesModalEdit.modalCabezera}
                    style={{
                      padding: "0px 0 10px 0px",
                      fontSize: "26px",
                      width: "65rem",
                    }}
                  >
                    <h1 className={stylesModalEdit.tituloModal}>
                      {imagenProducto
                        ? `Nombre y Ruta de la Imagen Anterior: ${imagenProducto}`
                        : `Nombre de la Nueva Imagen Seleccionada: ${nombreImagen}`}
                    </h1>
                  </section>
                  <Image
                    src={
                      imagenProducto
                        ? imagenProducto
                        : URL.createObjectURL(nuevaImagen)
                    }
                    alt={imagenProducto ? imagenProducto : nombreImagen}
                    title={imagenProducto ? imagenProducto : nombreImagen}
                    layout="intrinsic"
                    width={350}
                    height={350}
                    style={{ borderRadius: "0.5rem" }}
                  />
                  <section
                    className={stylesModalEdit.modalCabezera}
                    style={{
                      padding: "0px 0px 10px",
                      borderTop: "1px solid rgb(232, 232, 232)",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "10px",
                      width: "65rem",
                      marginBottom: "0",
                      borderBottom: "none",
                    }}
                  >
                    <p style={{ fontSize: "20px" }}>
                      El Tamano Apropiado Para la Imagen Debe Ser 200 x 200
                      Pixeles
                    </p>
                    <label
                      className={stylesModalEdit.botonFactura}
                      style={{
                        width: "20rem",
                        boxShadow: "0px 0px 0.7rem 0 #000000",
                      }}
                      htmlFor="Imagen"
                    >
                      Seleccionar Una Imagen
                    </label>
                    <input
                      accept=".png, .apng, .gif, .jpg, .jpeg, .svg"
                      onChange={obtenerImagenNueva}
                      className={stylesInputsEdit.input}
                      style={{
                        display: "none",
                      }}
                      id="Imagen"
                      type="file"
                    />
                  </section>
                </section>
              </section>
              <section style={{ display: "flex", justifyContent: "center" }}>
<button
  className={stylesModalEdit.botonFactura}
  style={{
    width: "27rem",
    marginBottom: "0",
    boxShadow: "0px 0px 0.7rem 0 #000000",
  }}
>
  Guardar Cambios
</button>
              </section>
            </section>
          </section>
        </section>
      </form>
  ) : (
    null
  );
};

export default VentanaModalEditarProducto;