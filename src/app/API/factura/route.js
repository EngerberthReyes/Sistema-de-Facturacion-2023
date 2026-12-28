import { NextResponse } from "next/server";
import { client } from "@/libreria/pgAdmin.js";

const parsearNumeroSeguro = (valor) => {
  if (typeof valor === "number") return valor;
  if (valor === null || valor === undefined || valor === "") return NaN;

  const texto = String(valor)
    .trim()
    .replace(/\s+/g, "")
    .replace(/\.(?=\d{3}(\D|$))/g, "")
    .replace(",", ".");

  return Number(texto);
};

export const POST = async (request) => {
  let enTransaccion = false;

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

    const totalNum = parsearNumeroSeguro(totalConIva);
    if (!Number.isFinite(totalNum) || totalNum < 0) {
      return NextResponse.json(
        { error: "El campo 'totalConIva' debe ser un número válido" },
        { status: 400 },
      );
    }

    const cedulaNum = parsearNumeroSeguro(cedulaCliente);
    if (!Number.isInteger(cedulaNum) || cedulaNum <= 0) {
      return NextResponse.json(
        { error: "El campo 'cedulaCliente' debe ser un número entero válido" },
        { status: 400 },
      );
    }

    for (let i = 0; i < datos.length; i++) {
      const item = datos[i] ?? {};
      const precioItem = parsearNumeroSeguro(item.precio);
      const cantidadItem = parsearNumeroSeguro(item.cantidad);

      if (!item.codigo || !item.nombre) {
        return NextResponse.json(
          { error: `El producto en la posición ${i} requiere código y nombre` },
          { status: 400 },
        );
      }

      if (!Number.isFinite(precioItem) || precioItem < 0) {
        return NextResponse.json(
          { error: `Precio inválido en el producto "${item.nombre}"` },
          { status: 400 },
        );
      }

      if (!Number.isFinite(cantidadItem) || cantidadItem <= 0) {
        return NextResponse.json(
          { error: `Cantidad inválida en el producto "${item.nombre}"` },
          { status: 400 },
        );
      }
    }

    const metodoPagoNormalizado = Array.isArray(metodoDePago)
      ? metodoDePago.join(", ")
      : String(metodoDePago || "No especificado");

    await client.query("BEGIN");
    enTransaccion = true;

    const registrosInsertados = [];

    for (let i = 0; i < datos.length; i++) {
      const item = datos[i];
      const precioItem = Math.round(parsearNumeroSeguro(item.precio));
      const cantidadItem = Math.round(parsearNumeroSeguro(item.cantidad));

      const inserted = await client.query(
        `INSERT INTO factura (
          nombre_de_usuario,
          nombre_de_cliente,
          codigo_de_producto,
          cedula_de_cliente,
          nombre_de_producto,
          precio_de_producto,
          metodo_de_pago,
          total,
          cantidad_de_producto
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *;`,
        [
          nombreUsuario || "Usuario",
          nombreCliente || "Cliente",
          String(item.codigo),
          cedulaNum,
          String(item.nombre),
          precioItem,
          metodoPagoNormalizado,
          totalNum,
          cantidadItem,
        ],
      );

      if (inserted.rows[0]) {
        registrosInsertados.push(inserted.rows[0]);
      }
    }

    await client.query("COMMIT");
    enTransaccion = false;

    return NextResponse.json(
      { ok: true, results: registrosInsertados },
      { status: 201 },
    );
  } catch (error) {
    if (enTransaccion) {
      try {
        await client.query("ROLLBACK");
      } catch (rollbackError) {
        console.error("Error en ROLLBACK:", rollbackError);
      }
    }

    console.error("Error en POST /api/factura:", error);

    if (error?.code === "23505") {
      return NextResponse.json(
        {
          error:
            "Ya existe un registro con ese valor único en la tabla factura",
          detail: error.detail,
        },
        { status: 409 },
      );
    }

    if (error?.code === "22P02" || error?.code === "23502") {
      return NextResponse.json(
        { error: "Datos inválidos o faltantes para registrar la factura" },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: "Error al registrar la factura" },
      { status: 500 },
    );
  }
};
