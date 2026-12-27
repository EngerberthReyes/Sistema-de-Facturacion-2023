import { NextResponse } from "next/server";
import { client } from "@/libreria/pgAdmin.js";




export const GET = async (request) => {
  try {
    const data = await client.query(
      "SELECT cedula_de_cliente, nombre, apellido, telefono, nacionalidad FROM cliente;",
    );

    return NextResponse.json({ results: data.rows }, { status: 200 });
  } catch (error) {
    console.error("Error en GET /api/cliente:", error);
    return NextResponse.json(
      { error: "Error al obtener los clientes" },
      { status: 500 },
    );
  }
};

export const POST = async (request) => {
  try {
    const body = await request.json();
    const { clienteDatos } = body ?? {};

    if (
      !clienteDatos ||
      !clienteDatos.cedula ||
      !clienteDatos.nombre ||
      !clienteDatos.apellido ||
      !clienteDatos.telefono ||
      !clienteDatos.documentacion
    ) {
      return NextResponse.json(
        { error: "Faltan datos obligatorios del cliente" },
        { status: 400 },
      );
    }

    const cedulaNum = Number(clienteDatos.cedula);
    const telefonoLimpio = String(clienteDatos.telefono).trim();

    const inserted = await client.query(
      "INSERT INTO cliente(cedula_de_cliente, nombre, apellido, telefono, nacionalidad) VALUES($1, $2, $3, $4, $5) RETURNING *;",
      [
        cedulaNum,
        String(clienteDatos.nombre).trim(),
        String(clienteDatos.apellido).trim(),
        telefonoLimpio,
        String(clienteDatos.documentacion).trim(),
      ],
    );

    return NextResponse.json(inserted.rows[0], { status: 201 });
  } catch (error) {
    console.error("Error en POST /api/cliente:", error);
    return NextResponse.json(
      { error: "Error al registrar el cliente" },
      { status: 500 },
    );
  }
};
