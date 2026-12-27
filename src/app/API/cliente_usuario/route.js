import { NextResponse } from "next/server";
import { client } from "@/libreria/pgAdmin.js";




export const GET = async (request) => {
  try {
    const dataDeUsuario = await client.query(
      "SELECT id_usuario, nombre_de_usuario FROM usuario ORDER BY id_usuario DESC LIMIT 1;",
    );

    const dataDeCliente = await client.query(
      "SELECT cedula_de_cliente, nombre, apellido FROM cliente ORDER BY cedula_de_cliente DESC LIMIT 1;",
    );

    const ultimoUsuario = dataDeUsuario.rows[0];
    const ultimoCliente = dataDeCliente.rows[0];

    if (!ultimoUsuario || !ultimoCliente) {
      return NextResponse.json(
        { error: "No hay suficientes registros de usuario o cliente" },
        { status: 400 },
      );
    }

    const nombreCompletoCliente = `${ultimoCliente.nombre ?? ""} ${
      ultimoCliente.apellido ?? ""
    }`.trim();

    const inserted = await client.query(
      "INSERT INTO cliente_usuario (fk_id_usuario, nombre_de_usuario, fk_cedula_de_cliente, nombre_de_cliente) VALUES($1, $2, $3, $4) RETURNING *;",
      [
        ultimoUsuario.id_usuario,
        ultimoUsuario.nombre_de_usuario,
        ultimoCliente.cedula_de_cliente,
        nombreCompletoCliente,
      ],
    );

    return NextResponse.json(
      { ok: true, results: inserted.rows[0] },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error en GET /api/cliente_usuario:", error);
    return NextResponse.json(
      { error: "Error al registrar la relación cliente-usuario" },
      { status: 500 },
    );
  }
};
