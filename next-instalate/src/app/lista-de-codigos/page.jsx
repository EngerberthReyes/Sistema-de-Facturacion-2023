"use client";

import Image from "next/image";
import head from "next/head";
import style from "./styles-listadecodigos.module.css";
// import Reloj from '@/components/fecha/Fecha.jsx'
import { EnlaceVolverFacturar } from "@/components/enlace/enlace.jsx";

export default function ListaDeCodigos() {
  return (
    <>
      <head>
        <title>Lista de Codigos - Sistema de Facturación</title>
        <link rel="favicon" href="/icon2.png" type="image/png" />
      </head>
      <body className={style.body}>
        <section className={style.contenedorPrincipal}>
          <h1 className={style.h1}>Lista de Codigos</h1>
          <article className={style.tablaContenedor}>
            <table className={style.table}>
              <thead>
                <tr className={style.tr}>
                  <th className={style.th}>Codigo de Producto</th>
                  <th className={style.th}>Nombre del Producto</th>
                  <th className={style.th}>Precio del Producto</th>
                </tr>
              </thead>
              <tbody>
                <tr className={style.tr}>
                  <td className={style.td}>Code-01</td>
                  <td className={style.td}>Muerte [Album]</td>
                  <td className={style.td}>1$</td>
                </tr>
                <tr className={style.tr}>
                  <td className={style.td}>Code-02</td>
                  <td className={style.td}>Vida [Album]</td>
                  <td className={style.td}>1$</td>
                </tr>
                <tr className={style.tr}>
                  <td className={style.td}>Code-03</td>
                  <td className={style.td}>Porfiado [Album]</td>
                  <td className={style.td}>40$</td>
                </tr>
                <tr className={style.tr}>
                  <td className={style.td}>Code-04</td>
                  <td className={style.td}>SX Vintage ST 57 Vintage</td>
                  <td className={style.td}>250$</td>
                </tr>
                <tr className={style.tr}>
                  <td className={style.td}>Code-05</td>
                  <td className={style.td}>Bateria</td>
                  <td className={style.td}>473$</td>
                </tr>
                <tr className={style.tr}>
                  <td className={style.td}>Code-06</td>
                  <td className={style.td}>Piano</td>
                  <td className={style.td}>760$</td>
                </tr>
                <tr className={style.tr}>
                  <td className={style.td}>Code-07</td>
                  <td className={style.td}>Microfono</td>
                  <td className={style.td}>100$</td>
                </tr>
                <tr className={style.tr}>
                  <td className={style.td}>Code-08</td>
                  <td className={style.td}>Trompeta</td>
                  <td className={style.td}>820$</td>
                </tr>
              </tbody>
            </table>
          </article>
          <EnlaceVolverFacturar />
        </section>
      </body>
    </>
  );
}