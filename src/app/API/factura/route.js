import { NextResponse } from "next/server";
import { client } from "@/libreria/pgAdmin.js";




export const POST = async (request) => {
  try {
    const body = await request.json();
    const {
      datos,
      nombreCliente,
      nombreUsuario,
      cedulaCliente,
      metodoDePago,
      totalConIva,
    } = body ?? {};

    if (!Array.isArray(datos) || datos.length === 0) {
      return NextResponse.json(
        { error: "El arreglo 'datos' debe contener al menos un producto" },
        { status: 400 },
      );
    }

    const metodoPagoNormalizado = Array.isArray(metodoDePago)
      ? metodoDePago.join(", ")
      : metodoDePago;

    const registrosInsertados = [];

    for (let i = 0; i < datos.length; i++) {
      const item = datos[i];
      const inserted = await client.query(
        "INSERT INTO factura(nombre_de_usuario, nombre_de_cliente, codigo_de_producto, cedula_de_cliente, nombre_de_producto, precio_de_producto, metodo_de_pago, total, cantidad_de_producto) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *;",
        [
          nombreUsuario,
          nombreCliente,
          item.codigo,
          Number(cedulaCliente),
          item.nombre,
          Number(item.precio),
          metodoPagoNormalizado,
          Number(totalConIva),
          Number(item.cantidad),
        ],
      );

      if (inserted.rows[0]) {
        registrosInsertados.push(inserted.rows[0]);
      }
    }

    return NextResponse.json(
      { ok: true, results: registrosInsertados },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error en POST /api/factura:", error);
    return NextResponse.json(
      { error: "Error al registrar la factura" },
      { status: 500 },
    );
  }
};
