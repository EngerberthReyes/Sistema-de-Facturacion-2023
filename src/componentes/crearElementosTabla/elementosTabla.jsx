"use client";

import styles from "../../app/facturar/styles-facturar.module.css";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const ElementosTabla = ({
  svg,
  elementos = [],
  incrementarCantidad,
  decrementarCantidad,
  quitarProducto,
  setCantidad,
  setPrecioConIva,
  setPrecioSinIva,
}) => {
  const [totalConIva, setTotalConIva] = useState("0.00");
  const [totalSinIva, setTotalSinIva] = useState(0);
  const [cantidadTotal, setCantidadTotal] = useState("00");

  useEffect(() => {
    const lista = Array.isArray(elementos) ? elementos : [];

    const sumaNeto = lista.reduce(
      (acumuladoPrecio, elemento) =>
        acumuladoPrecio + (Number(elemento.precio) || 0),
      0,
    );

    const sumaCantidad = lista.reduce(
      (acumuladoCantidad, elemento) =>
        acumuladoCantidad + (Number(elemento.cantidad) || 0),
      0,
    );

    const cantidadFormateada =
      sumaCantidad < 10 ? `0${sumaCantidad}` : String(sumaCantidad);
    const netoRedondeado = Number(sumaNeto.toFixed(2));
    const conIvaFormateado = (netoRedondeado * 1.16).toFixed(2);
    const sinIvaFormateado = netoRedondeado.toFixed(2);

    setTotalSinIva(netoRedondeado);
    setTotalConIva(conIvaFormateado);
    setCantidadTotal(cantidadFormateada);

    if (typeof setCantidad === "function") {
      setCantidad(cantidadFormateada);
    }
    if (typeof setPrecioConIva === "function") {
      setPrecioConIva(conIvaFormateado);
    }
    if (typeof setPrecioSinIva === "function") {
      setPrecioSinIva(sinIvaFormateado);
    }
  }, [elementos, setCantidad, setPrecioConIva, setPrecioSinIva]);

  return (
    <>
      {elementos.map((elemento, index) => {
        const precioNum = Number(elemento.precio) || 0;
        const precioTexto = Number.isInteger(precioNum)
          ? `${precioNum} US$`
          : `${precioNum.toFixed(2)} US$`;

        return (
          <tr
            key={`${elemento.codigo || "prod"}-${elemento.nombre || "item"}-${index}`}
          >
            <td className={styles.td}>{elemento.codigo}</td>
            <td className={styles.td}>{elemento.nombre}</td>
            <td className={`${styles.td} ${styles.cantidad}`}>
              <button
                type="button"
                className={styles.decremento}
                onClick={() => decrementarCantidad(index)}
              >
                -
              </button>
              <p className={styles.textoCantidad}>{elemento.cantidad}</p>
              <button
                type="button"
                className={styles.incremento}
                onClick={() => incrementarCantidad(index)}
              >
                +
              </button>
            </td>
            <td className={styles.td}>{precioTexto}</td>
            <td
              className={styles.celdaEspecial}
              onClick={() => quitarProducto(index)}
            >
              <Image
                alt="x-square.svg"
                className={styles.imgQuitar}
                width={20}
                height={34}
                src={svg}
              />
            </td>
          </tr>
        );
      })}

      {elementos.length > 0 && (
        <>
          <tr>
            <td className={styles.td}>Cantidad Total</td>
            <td
              className={styles.celdasSinBordes}
              style={{ borderBottom: "2px solid #eeeeee" }}
            ></td>
            <td
              className={styles.celdasSinBordes}
              style={{ borderBottom: "2px solid #eeeeee" }}
            >
              {cantidadTotal}
            </td>
            <td
              className={styles.celdasSinBordesTotal}
              style={{ borderBottom: "2px solid #eeeeee" }}
            ></td>
            <td
              style={{
                borderTop: "none",
                borderBottom: "2px solid #eeeeee",
                borderRight: "2px solid #eeeeee",
              }}
            ></td>
          </tr>
          <tr>
            <td className={styles.td} style={{ wordBreak: "break-word" }}>
              Impuestos [IVA]
            </td>
            <td className={styles.celdasSinBordes}></td>
            <td className={styles.celdasSinBordes}></td>
            <td className={styles.celdasSinBordesTotal}>+ 16%</td>
            <td
              style={{ borderTop: "none", borderRight: "2px solid #eeeeee" }}
            ></td>
          </tr>
          <tr>
            <td className={styles.td} style={{ padding: "14px 0" }}>
              Total a Pagar
            </td>
            <td
              className={styles.celdasSinBordes}
              style={{
                borderTop: "2px solid #eeeeee",
                borderBottom: "2px solid #eeeeee",
              }}
            >{`Precio Neto: ${totalSinIva.toLocaleString("es-VE", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })} US$`}</td>
            <td
              className={styles.celdasSinBordes}
              style={{
                borderTop: "2px solid #eeeeee",
                borderBottom: "2px solid #eeeeee",
              }}
            ></td>
            <td
              className={styles.celdasSinBordesTotal}
              style={{
                borderTop: "2px solid #eeeeee",
                borderBottom: "2px solid #eeeeee",
              }}
            >
              Total:{" "}
              <span
                style={{
                  color: "#00ff00",
                  fontSize: "15px",
                }}
              >{`${totalConIva.toLocaleString("es-VE", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })} US$`}</span>
            </td>
            <td
              style={{
                borderTop: "2px solid #eeeeee",
                borderBottom: "2px solid #eeeeee",
                borderRight: "2px solid #eeeeee",
              }}
            ></td>
          </tr>
        </>
      )}
    </>
  );
};

export default ElementosTabla;
