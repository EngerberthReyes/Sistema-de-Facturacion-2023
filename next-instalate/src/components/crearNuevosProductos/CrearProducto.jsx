import React, { useState } from "react";
import styles from "../../app/facturar/styles-facturar.module.css";
import Image from "next/image";

const CrearProducto = ({ agregarElemento, productosElementos }) => {
  const [productosInvertidos, setProductosInvertidos] = useState([]);

  const manejadorOrdenInverso = (index) => {
    setProductosInvertidos((elementosAnteriores) => {
      const nuevosInvertidos = [...elementosAnteriores];
      nuevosInvertidos[index] = !nuevosInvertidos[index];
      return nuevosInvertidos;
    });
  };

  const productosElementosInvertidos = [...productosElementos].reverse();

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
              src="/IMG/Productos-Img/Muerte.jpg"
              width={200}
              height={200}
              alt="Muerte.jpg"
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
          </section>
        </section>
      ))}
    </>
  );
};

export default CrearProducto;