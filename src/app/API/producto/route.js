import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { client } from "@/libreria/pgAdmin.js";

const EXTENSIONES_PERMITIDAS = new Map([
  ["image/jpeg", ".jpg"],
  ["image/jpg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/gif", ".gif"],
  ["image/svg+xml", ".svg"],
]);

const guardarImagenEnDisco = async (archivo) => {
  if (!archivo || typeof archivo === "string") {
    return null;
  }

  if (typeof archivo.arrayBuffer !== "function") {
    return null;
  }

  const extension = EXTENSIONES_PERMITIDAS.get(archivo.type);
  if (!extension || !String(archivo.type || "").startsWith("image/")) {
    throw new Error(
      "Formato de imagen no permitido (usa JPG, PNG, WEBP, GIF o SVG)",
    );
  }

  const tamanoMaximoBytes = 5 * 1024 * 1024;
  if (archivo.size > tamanoMaximoBytes) {
    throw new Error("La imagen supera el límite de 5 MB");
  }

  const bytes = await archivo.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const carpetaDestino = path.join(
    process.cwd(),
    "public",
    "IMG",
    "Productos-Img",
  );
  await mkdir(carpetaDestino, { recursive: true });

  const nombreBaseOriginal = path
    .basename(archivo.name || "producto", path.extname(archivo.name || ""))
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 60);

  const nombreArchivo = `${Date.now()}-${nombreBaseOriginal || "producto"}${extension}`;
  const rutaCompleta = path.join(carpetaDestino, nombreArchivo);

  await writeFile(rutaCompleta, buffer);

  return `/IMG/Productos-Img/${nombreArchivo}`;
};




export const GET = async (request) => {
  try {
    const data = await client.query(
      "SELECT codigo, nombre_de_producto, precio_de_producto, url_imagen FROM producto;",
    );

    return NextResponse.json({ results: data.rows }, { status: 200 });
  } catch (error) {
    console.error("Error en GET /API/producto:", error);
    return NextResponse.json(
      { error: "Error al obtener los productos" },
      { status: 500 },
    );
  }
};

export const POST = async (request) => {
  let codigoLimpio = "";

  try {
    const contentType = request.headers.get("content-type") || "";
    let codigo = "";
    let nombreProducto = "";
    let precioProducto = "";
    let nombreImagen = "";
    let archivoSubido = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      codigo = formData.get("codigo") ?? "";
      nombreProducto = formData.get("nombreProducto") ?? "";
      precioProducto = formData.get("precioProducto") ?? "";
      nombreImagen = formData.get("nombreImagen") ?? "";
      archivoSubido =
        formData.get("file") ?? formData.get("imagen") ?? formData.get("image");
    } else {
      const body = await request.json();
      ({ codigo, nombreProducto, precioProducto, nombreImagen } = body ?? {});
    }

    codigoLimpio = typeof codigo === "string" ? codigo.trim() : "";
    const nombreLimpio =
      typeof nombreProducto === "string" ? nombreProducto.trim() : "";
    const precioNumero = Number(precioProducto);

    let imagenLimpia = "";
    if (archivoSubido && typeof archivoSubido !== "string") {
      try {
        imagenLimpia = (await guardarImagenEnDisco(archivoSubido)) || "";
      } catch (errImagen) {
        return NextResponse.json(
          { error: errImagen?.message || "Error al guardar la imagen" },
          { status: 400 },
        );
      }
    } else if (typeof nombreImagen === "string") {
      imagenLimpia = nombreImagen.trim();
    }

    if (!codigoLimpio || !nombreLimpio || !imagenLimpia) {
      return NextResponse.json(
        { error: "Faltan datos obligatorios del producto" },
        { status: 400 },
      );
    }

    if (
      precioProducto === undefined ||
      precioProducto === null ||
      precioProducto === "" ||
      Number.isNaN(precioNumero) ||
      !Number.isFinite(precioNumero) ||
      precioNumero < 0
    ) {
      return NextResponse.json(
        {
          error:
            "El precio del producto debe ser un número válido igual o mayor a 0",
        },
        { status: 400 },
      );
    }

    const inserted = await client.query(
      "INSERT INTO producto(codigo, nombre_de_producto, precio_de_producto, url_imagen) VALUES($1, $2, $3, $4) RETURNING *;",
      [codigoLimpio, nombreLimpio, precioNumero, imagenLimpia],
    );

    return NextResponse.json(inserted.rows[0], { status: 201 });
  } catch (error) {
    if (error?.code === "23505") {
      return NextResponse.json(
        {
          error: `Ya existe un producto registrado con el código "${codigoLimpio}".`,
        },
        { status: 409 },
      );
    }

    if (error?.code === "22P02") {
      return NextResponse.json(
        { error: "Formato de datos inválido para la base de datos" },
        { status: 400 },
      );
    }

    console.error("Error en POST /API/producto:", error);
    return NextResponse.json(
      { error: "Error al crear el producto" },
      { status: 500 },
    );
  }
};

export const DELETE = async (request) => {
  try {
    const body = await request.json();
    const { codigo } = body ?? {};
    const codigoLimpio = typeof codigo === "string" ? codigo.trim() : "";

    if (!codigoLimpio) {
      return NextResponse.json(
        { error: "El campo 'codigo' es obligatorio" },
        { status: 400 },
      );
    }

    const data = await client.query(
      "DELETE FROM producto WHERE codigo = $1 RETURNING codigo;",
      [codigoLimpio],
    );

    if (data.rowCount === 0) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { deleted: true, codigo: data.rows[0].codigo },
      { status: 200 },
    );
  } catch (error) {
    if (error?.code === "23503") {
      return NextResponse.json(
        {
          error:
            "No se puede eliminar el producto porque está asociado a registros existentes (como facturas).",
        },
        { status: 409 },
      );
    }

    console.error("Error en DELETE /API/producto:", error);
    return NextResponse.json(
      { error: "Error al eliminar el producto" },
      { status: 500 },
    );
  }
};
