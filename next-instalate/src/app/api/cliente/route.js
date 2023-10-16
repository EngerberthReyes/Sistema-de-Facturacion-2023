import { NextRequest } from "next/server";
import { client } from "@/libreria/pgAdmin.js";

/**
 * @param {NextRequest} request
 */

export async function GET(request) {
  const data = await client.query(
    "SELECT cedula_de_cliente, nombre, apellido, telefono, nacionalidad FROM cliente;"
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
  const { clienteDatos } = body;

  const inserted = await client.query(
    "INSERT INTO cliente(cedula_de_cliente, nombre, apellido, telefono, nacionalidad) VALUES($1, $2, $3, $4, $5) RETURNING *;",
    [
      Number(clienteDatos.cedula),
      clienteDatos.nombre,
      clienteDatos.apellido,
      Number(clienteDatos.telefono),
      clienteDatos.documentacion,
    ]
  );

  console.log(inserted);

  return Response.json(inserted.rows[0]);
};