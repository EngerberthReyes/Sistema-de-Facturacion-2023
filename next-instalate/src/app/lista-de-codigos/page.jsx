"use client";

import Image from "next/image";
import head from "next/head";
import "./styles-listadecodigos.css";
// import Reloj from '@/components/fecha/Fecha.jsx'
import { EnlaceIngresarFacturar } from "@/components/enlace/enlace.jsx";

export default function ListaDeCodigos() {
  return (
    <>
      <head>
        <title>Lista de Codigos - Sistema de Facturación</title>
        <link rel="favicon" href="/icon2.png" type="image/png" />
      </head>
      <body>
        <section class="contenedor-principal">
          <h1>Lista de Codigos</h1>
          <article class="tabla-contenedor">
            <table>
              <thead>
                <tr>
                  <th>Codigo de Producto</th>
                  <th>Nombre del Producto</th>
                  <th>Precio del Producto</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Code-01</td>
                  <td>Muerte [Album]</td>
                  <td>1$</td>
                </tr>
                <tr>
                  <td>Code-02</td>
                  <td>Vida [Album]</td>
                  <td>1$</td>
                </tr>
                <tr>
                  <td>Code-03</td>
                  <td>Porfiado [Album]</td>
                  <td>40$</td>
                </tr>
                <tr>
                  <td>Code-04</td>
                  <td>SX Vintage ST 57 Vintage</td>
                  <td>250$</td>
                </tr>
                <tr>
                  <td>Code-05</td>
                  <td>Bateria</td>
                  <td>473$</td>
                </tr>
                <tr>
                  <td>Code-06</td>
                  <td>Piano</td>
                  <td>760$</td>
                </tr>
                <tr>
                  <td>Code-07</td>
                  <td>Microfono</td>
                  <td>100$</td>
                </tr>
                <tr>
                  <td>Code-08</td>
                  <td>Trompeta</td>
                  <td>820$</td>
                </tr>
              </tbody>
            </table>
          </article>
          <EnlaceIngresarFacturar />
        </section>
      </body>
    </>
  );
}