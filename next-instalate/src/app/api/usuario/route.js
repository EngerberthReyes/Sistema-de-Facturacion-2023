import { NextRequest } from "next/server";
import { client } from "@/libreria/pgAdmin.js";

/**
 * @param {NextRequest} request
 */

export async function GET(request) {
  const data = await client.query(
    "SELECT id_usuario, nombre_de_usuario FROM usuario;"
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
  const { nombre } = body;

  const inserted = await client.query(
    "INSERT INTO usuario(nombre_de_usuario) VALUES($1) RETURNING *;",
    [nombre.nombre_de_usuario]
  );

  console.log(inserted);

  return Response.json(inserted.rows[0]);
}
