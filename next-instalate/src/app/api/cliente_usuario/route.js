import { NextRequest } from "next/server";
import { client } from "@/libreria/pgAdmin.js";

/**
 * @param {NextRequest} request
 */
export async function GET(request) {
  try {
    const dataDeUsuario = await client.query(
      "SELECT id_usuario, nombre_de_usuario FROM usuario;"
    );

    const dataDeCliente = await client.query(
      "SELECT cedula_de_cliente, nombre, apellido FROM cliente;"
    );

    const inserted = await client.query(
      "INSERT INTO cliente_usuario (fk_id_usuario, nombre_de_usuario, fk_cedula_de_cliente, nombre_de_cliente) VALUES($1, $2, $3, $4) RETURNING *;",
      [dataDeUsuario.rows.at(-1).id_usuario, dataDeUsuario.rows.at(-1).nombre_de_usuario, dataDeCliente.rows.at(-1).cedula_de_cliente, dataDeCliente.rows.at(-1).nombre.concat(` ${dataDeCliente.rows.at(-1).apellido}`)]
    );
  } catch (error) {
    console.error(error);
  }
}