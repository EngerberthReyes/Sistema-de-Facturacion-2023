
{/*
import React, { useState } from "react";
import Image from "next/image";
import stylesModalEdit from "../../app/facturar/styles-facturar.module.css";
import stylesInputsEdit from "../../app/cliente-registrado/styles-clienteregistrado.module.css";
import FormularioEdicionProducto from './formulario.jsx';

const VentanaModalEditarProducto = ({
        estadoModalEditar,
        setEstadoModalEditar,
        imagenProducto,
        mostrarModalEditar,
        setMostrarModalEditar,
        agregarProductos,
        setAgregarProductos,
        elementoEditado,
        setElementoEditado
}) => {
const [nombreEditado, setNombreEditado] = useState('')
const [precioEditado, setPrecioEditado] = useState('');
      


  const manejadorInformacion = (event) => {
    event.preventDefault();

    onSubmit(nombreEditado, precioEditado, nombreImagenEditada, nuevaImagenEditada);

    setNombreEditado("X Producto");
    setPrecioEditado(0)

    setEstadoModalEditar(false);
  };
  const guardarCambios = (nombre, precio, imagen, nombreImagen) => {
  console.log("Guardando cambios:", nombre, precio, imagen, nombreImagen);
      setNuevaImagenEditada();
    setNombreImagenEditada();
};

   */}
const [nombreImagenEditada, setNombreImagenEditada] = useState();
    const [nuevaImagenEditada, setNuevaImagenEditada] = useState();
  const obtenerImagenNueva = (event) => {
    const archivoEditado = event.target.files[0];
    const nombreImagenSeleccionada = archivoEditado.name;
    const imagenSeleccionada = archivoEditado;
    setElementoEditado({
      ...elementoEditado,
      imagen: imagenSeleccionada,
      nombreImagen: nombreImagenSeleccionada
    });
  };

  return estadoModalEditar ? (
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
              <h1 className={stylesModalEdit.tituloModal}>Editor de Productos</h1>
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
              value={elementoEditado.nombre}
              onChange={(e) =>
                setElementoEditado({
                  ...elementoEditado,
                  nombre: e.target.value
                })
              }
                placeholder={`Introduzca un Nuevo Nombre`}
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
                  placeholder={`Introduzca un Nuevo Precio`}
                  id="Precio"
                  htmlFor="precio"
                  type="number"
                  value={elementoEditado.precio}
              onChange={(e) => 
                setElementoEditado({
                  ...elementoEditado,
                  precio: parseInt(e.target.value)
                })
              }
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
                      {nombreImagenEditada
                        ? `Nombre de la Nueva Imagen Seleccionada: ${nombreImagenEditada}`
                        : `Nombre y Ruta de la Imagen Anterior: ${elementoEditado.imagen}`}
                    </h1>
                  </section>
                  <Image
                    src={
                      nuevaImagenEditada
                        ? URL.createObjectURL(nuevaImagenEditada)
                        : elementoEditado.imagen
                    }
                    alt={nombreImagenEditada ? nombreImagenEditada : elementoEditado.imagen}
                    title={nombreImagenEditada ? nombreImagenEditada : elementoEditado.nombreImagenEditada}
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
                              {elementoEditado && elementoEditado.nombre && (
<button
type="button"
  onClick={() => {
    guardarCambios(elementoEditado.nombre, elementoEditado.precio, nuevaImagenEditada, nombreImagenEditada)
                      setMostrarModalEditar(false)
                      
    setTimeout(() => {
      setEstadoModalEditar(false);
    }, 500);
  }}
  className={stylesModalEdit.botonFactura}
  style={{
    width: "27rem",
    marginBottom: "0",
    boxShadow: "0px 0px 0.7rem 0 #000000",
  }}
>
  Guardar Cambios
</button>
            )}
              </section>
            </section>
          </section>
        </section>
  ) : (
    null
  );
};

export default VentanaModalEditarProducto;