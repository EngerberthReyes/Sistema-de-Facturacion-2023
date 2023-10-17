import { NextRequest, NextResponse } from "next/server";
import { client } from "@/libreria/pgAdmin.js";

/**
 * @param {NextRequest} request
 */

export async function POST(request) {
  const body = await request.json();
  const {
    datos,
    nombreCliente,
    nombreUsuario,
    cedulaCliente,
    metodoDePago,
    totalConIva,
  } = body;

  for (let i = 0; i < datos.length; i++) {
    const inserted = await client.query(
      "INSERT INTO factura(nombre_de_usuario, nombre_de_cliente, codigo_de_producto, cedula_de_cliente, nombre_de_producto, precio_de_producto, metodo_de_pago, total, cantidad_de_producto) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *;",
      [
        nombreUsuario,
        nombreCliente,
        datos[i].codigo,
        Number(cedulaCliente),
        datos[i].nombre,
        datos[i].precio,
        metodoDePago,
        Number(totalConIva),
        datos[i].cantidad,
      ]
    );
  };
};