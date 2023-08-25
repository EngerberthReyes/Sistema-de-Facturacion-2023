"use client";

import styles from "../../app/facturar/styles-facturar.module.css";
import Image from "next/image";

const CrearProducto = ({
  agregarElemento,
  quitarProductoInventario,
  productosElementosInvertidos,
  manejadorOrdenInverso,
  setProductosElementos,
  palancaModalEliminar,
  manejadorInformacionEliminar,
}) => {
  return (
    <>
      {productosElementosInvertidos.map((producto, index) => (
        <section
          className={`producto ${styles.producto}`}
          data-nombre={producto.nombre}
          data-precio={producto.precio}
          data-codigo={`Code-${producto.codigo}`}
          onClick={(event) => {
            agregarElemento(event);
            manejadorOrdenInverso(index);
          }}
          key={index}
        >
          <section
            className={`producto ${styles.producto} ${styles.gridCuadradoProducto}`}
          >
            <Image
              className={styles.imgProducto}
              src={
                producto.imagen
                  ? URL.createObjectURL(producto.imagen)
                  : "/PatronMas.png"
              }
              alt={
                producto.nombreImagen ? producto.nombreImagen : "PatronMas.png"
              }
              title={
                producto.nombreImagen
                  ? producto.nombreImagen
                  : "Imagen Por Defecto."
              }
              width={200}
              height={200}
            />
            <h4 className={styles.h4}>
              Producto: <span> {producto.nombre}</span>
            </h4>
            <p className={styles.TituloProducto}>
              Precio: <span> {`${producto.precio} US$`}</span>
            </p>
            <p className={styles.TituloProducto}>
              Código: <span> {`Code-${producto.codigo}`}</span>
            </p>
            <button
              className={styles.botonQuitarProducto}
              title="Eliminar Producto"
              onClick={(event) => {
                event.stopPropagation();
                palancaModalEliminar();
                manejadorInformacionEliminar(index);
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
      ))}
    </>
  );
};

export default CrearProducto;