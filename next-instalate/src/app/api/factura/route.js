import { NextRequest, NextResponse } from "next/server";
import { client } from "@/libreria/pgAdmin.js";

/**
 * @param {NextRequest} request
 */

export async function POST(request) {
  const body = await request.json();
  const { datos, nombreCliente, nombreUsuario, cedulaCliente, metodoDePago, totalConIva } = body;

  datos.forEach(async (elemento) => {

    const inserted = await client.query(
      "INSERT INTO factura(fk_id_usuario, nombre_de_usuario, nombre_de_cliente, fk_codigo_producto, fk_cedula_de_cliente, nombre_de_producto, precio_de_producto, metodo_de_pago, total) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *;",
      [1, nombreUsuario, nombreCliente, elemento.codigo, Number(cedulaCliente), elemento.nombre, elemento.precio, metodoDePago, Number(totalConIva)]
    );

    console.log(inserted);
  });
}