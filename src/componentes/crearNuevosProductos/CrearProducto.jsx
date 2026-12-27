"use client";

import styles from "../../app/facturar/styles-facturar.module.css";
import Image from "next/image";

const resolverSrcImagen = (elemento) => {
  if (typeof Blob !== "undefined" && elemento?.imagen instanceof Blob) {
    return URL.createObjectURL(elemento.imagen);
  }
  if (typeof elemento?.imagen === "string" && elemento.imagen.trim() !== "") {
    return elemento.imagen;
  }
  if (
    typeof elemento?.nombreImagen === "string" &&
    elemento.nombreImagen.trim() !== ""
  ) {
    return elemento.nombreImagen.startsWith("/") ||
      elemento.nombreImagen.startsWith("http")
      ? elemento.nombreImagen
      : `/${elemento.nombreImagen}`;
  }
  return "/PatronMas.png";
};

const CrearProducto = ({
  agregarElemento,
  productosElementosInvertidos = [],
  manejadorOrdenInverso,
  palancaModalEliminar,
  manejadorInformacionEliminar,
}) => {
  return (
    <>
      {productosElementosInvertidos.map((elemento, index) => {
        const srcImagen = resolverSrcImagen(elemento);
        const tituloImagen = elemento?.nombreImagen || "Imagen Por Defecto.";
        const codigoMostrar = String(elemento?.codigo || "").startsWith("Code-")
          ? elemento.codigo
          : `Code-${elemento.codigo}`;

        return (
          <section
            className={`producto ${styles.producto}`}
            data-nombre={elemento.nombre}
            data-precio={elemento.precio}
            data-codigo={codigoMostrar}
            onClick={(event) => {
              if (typeof agregarElemento === "function") {
                agregarElemento(event);
              }
              if (typeof manejadorOrdenInverso === "function") {
                manejadorOrdenInverso(index);
              }
            }}
            key={`${codigoMostrar || "item"}-${elemento.nombre || "prod"}-${index}`}
          >
            <section
              className={`${styles.producto} ${styles.gridCuadradoProducto}`}
            >
              <Image
                className={styles.imgProducto}
                src={srcImagen}
                alt={tituloImagen}
                title={tituloImagen}
                width={200}
                height={200}
                unoptimized={srcImagen.startsWith("blob:")}
              />
              <h4 className={styles.h4}>
                Producto: <span>{elemento.nombre}</span>
              </h4>
              <p className={styles.TituloProducto}>
                Precio: <span>{`${elemento.precio} US$`}</span>
              </p>
              <p className={styles.TituloProducto}>
                Código: <span>{codigoMostrar}</span>
              </p>
              <button
                type="button"
                className={styles.botonQuitarProducto}
                title="Eliminar Producto"
                onClick={(event) => {
                  event.stopPropagation();
                  if (typeof palancaModalEliminar === "function") {
                    palancaModalEliminar(codigoMostrar, index);
                  } else if (
                    typeof manejadorInformacionEliminar === "function"
                  ) {
                    manejadorInformacionEliminar("Si", index);
                  }
                }}
              >
                <Image
                  width={20}
                  height={20}
                  alt="x-square.svg"
                  src="/IMG/SVG/x-square.svg"
                />
              </button>
            </section>
          </section>
        );
      })}
    </>
  );
};

export default CrearProducto;
