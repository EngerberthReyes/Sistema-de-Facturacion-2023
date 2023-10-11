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
  const { codigo, nombreProducto, precioProducto, nombreImagen } = body;

  const inserted = await client.query(
    "INSERT INTO producto(codigo, nombre_de_producto, precio_de_producto, url_imagen) VALUES($1, $2, $3, $4) RETURNING *;",
    [codigo, nombreProducto, precioProducto, nombreImagen]
  );

  console.log(inserted);

  return Response.json(inserted.rows[0]);
}

export async function DELETE(request) {
  const body = await request.json();
  const { codigo } = body;

  const data = await client.query(
    "DELETE FROM producto WHERE codigo = $1",
    [codigo]
  );

  const rowCount = data.rowCount;

  if (rowCount > 0) {
    return new Response(JSON.stringify({ message: "Delete successful" }), {
      headers: { "Content-Type": "application/json" },
    });
  } else {
    return new Response(JSON.stringify({ message: "Delete failed" }), {
      headers: { "Content-Type": "application/json" },
    });
  }
}
