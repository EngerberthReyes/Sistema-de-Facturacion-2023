import { NextRequest } from "next/server";
import { client } from "@/libreria/pgAdmin.js";




export const GET = async (request) => {
  try {
    const data = await client.query(
      "SELECT id_usuario, nombre_de_usuario FROM usuario;",
    );

    const { rows, rowCount } = data;

    if (rowCount > 0) {
      return Response.json({ results: rows });
    }

    return new Response("", { status: 404 });
  } catch (error) {
    console.error("Error en GET /api/usuario:", error);
    return Response.json(
      { error: "Error al obtener los usuarios." },
      { status: 500 },
    );
  }
};




export const POST = async (request) => {
  try {
    const body = await request.json();
    const { nombre } = body ?? {};

    if (typeof nombre !== "string" || nombre.trim().length === 0) {
      return Response.json(
        { error: "El campo 'nombre' es obligatorio." },
        { status: 400 },
      );
    }

    const inserted = await client.query(
      "INSERT INTO usuario(nombre_de_usuario) VALUES($1) RETURNING *;",
      [nombre],
    );

    return Response.json(inserted.rows[0], { status: 201 });
  } catch (error) {
    console.error("Error en POST /api/usuario:", error);
    return Response.json(
      { error: "Error al registrar el usuario." },
      { status: 500 },
    );
  }
};
