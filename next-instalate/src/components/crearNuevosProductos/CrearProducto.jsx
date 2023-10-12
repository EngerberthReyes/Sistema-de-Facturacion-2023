"use client";

import styles from "../../app/facturar/styles-facturar.module.css";
import Image from "next/image";
import { useState } from 'react';
import { fetch } from "@/services/fetch.js" 

const CrearProducto = ({
  agregarElemento,
  quitarProductoInventario,
  productosElementosInvertidos,
  manejadorOrdenInverso,
  setProductosElementos,
  palancaModalEliminar,
  manejadorInformacionEliminar,
}) => {

  const [datosCompletos, setDatosCompletos] = useState([])

  const recogerTodosLosDatos = (datos) => {

    console.log(datos)
  }

    (async () => {
      const resp = await fetch({ url: 'http://localhost:3000/api/producto' });
      if (resp){

        const datosRecibidos = recogerTodosLosDatos(resp.results);
        if (datosRecibidos) {
          setDatosCompletos(datosRecibidos);
        }
      }
    })();


  return (
    <>
      {productosElementosInvertidos.map((datosCompletos, index) => (
        <section
          className={`producto ${styles.producto}`}
          data-nombre={datosCompletos.nombre}
          data-precio={datosCompletos.precio}
          data-codigo={`Code-${datosCompletos.codigo}`}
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
                datosCompletos.imagen
                  ? URL.createObjectURL(datosCompletos.imagen)
                  : "/PatronMas.png"
              }
              alt={
                datosCompletos.nombreImagen ? datosCompletos.nombreImagen : "PatronMas.png"
              }
              title={
                datosCompletos.nombreImagen
                  ? datosCompletos.nombreImagen
                  : "Imagen Por Defecto."
              }
              width={200}
              height={200}
            />
            <h4 className={styles.h4}>
              Producto: <span> {datosCompletos.nombre}</span>
            </h4>
            <p className={styles.TituloProducto}>
              Precio: <span> {`${datosCompletos.precio} US$`}</span>
            </p>
            <p className={styles.TituloProducto}>
              Código: <span> {`Code-${datosCompletos.codigo}`}</span>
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