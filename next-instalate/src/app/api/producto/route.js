import { NextRequest } from "next/server";
import { client } from "@/libreria/pgAdmin.js";

/**
 * @param {NextRequest} request
 */

export async function GET(request) {
  const data = await client.query(
    "SELECT codigo, nombre_de_producto, precio_de_producto, url_imagen FROM producto;"
  );

  const { rows, rowCount } = data;

  if (rowCount > 0) {
    return Response.json({ results: rows });
  } else {
    return new Response("", { status: 404 });
  }
}

export async function POST(request) {
  const body = await request.json();
  const { nombreProducto, precioProducto, imagenSrc } = body;

  const inserted = await client.query(
    "INSERT INTO usuario(nombre_de_producto, precio_de_producto, url_imagen) VALUES($1, $2, 3$) RETURNING *;",
    [nombreProducto, precioProducto, imagenSrc]
  );

  console.log(inserted);

  return Response.json(inserted.rows[0]);
}
