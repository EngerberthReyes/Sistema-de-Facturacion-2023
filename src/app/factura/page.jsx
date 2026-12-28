"use client";

import styles from "./styles-factura.module.css";
import { Suspense, useState, useEffect, useRef, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { fetch } from "@/services/fetch.js";

const CLAVE_FACTURA_ACTUAL = "factura_actual";
const CLAVE_FACTURAS_LOCAL = "facturas_local";

const leerFacturaLocal = () => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CLAVE_FACTURA_ACTUAL);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const guardarFacturaEnRespaldoLocal = (facturaData) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      CLAVE_FACTURA_ACTUAL,
      JSON.stringify(facturaData),
    );
    const existentes = JSON.parse(
      window.localStorage.getItem(CLAVE_FACTURAS_LOCAL) || "[]",
    );
    const lista = Array.isArray(existentes) ? existentes : [];
    lista.push(facturaData);
    window.localStorage.setItem(CLAVE_FACTURAS_LOCAL, JSON.stringify(lista));
  } catch {}
};

const parsearElementosUrl = (rawElementos, respaldoLocal) => {
  if (rawElementos) {
    try {
      const decodificado = decodeURIComponent(rawElementos);
      const parseado = JSON.parse(decodificado);
      if (Array.isArray(parseado)) return parseado;
    } catch {
      try {
        const parseadoDirecto = JSON.parse(rawElementos);
        if (Array.isArray(parseadoDirecto)) return parseadoDirecto;
      } catch {}
    }
  }

  return Array.isArray(respaldoLocal?.elementos) ? respaldoLocal.elementos : [];
};

const convertirNumeroMonto = (valor, fallback = 0) => {
  if (typeof valor === "number") {
    return Number.isFinite(valor) ? valor : fallback;
  }
  if (valor === null || valor === undefined || valor === "") {
    return fallback;
  }
  const limpio = String(valor)
    .trim()
    .replace(/\s+/g, "")
    .replace(/\.(?=\d{3}(\D|$))/g, "")
    .replace(",", ".");
  const num = Number(limpio);
  return Number.isFinite(num) ? num : fallback;
};

const formatearMontoVE = (valor) => {
  const num = convertirNumeroMonto(valor, 0);
  return num.toLocaleString("es-VE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const FacturaContenido = () => {
  const enrutadorLink = useRouter();
  const enrutador = useSearchParams();
  const enviadaRef = useRef(false);

  const [respaldoLocal, setRespaldoLocal] = useState(null);

  useEffect(() => {
    setRespaldoLocal(leerFacturaLocal());
  }, []);

  const cantidadTotal =
    enrutador.get("cantidadTotal") ?? respaldoLocal?.cantidadTotal ?? "00";
  const totalConIvaRaw =
    enrutador.get("totalConIva") ?? respaldoLocal?.totalConIva ?? "0.00";
  const totalSinIvaRaw =
    enrutador.get("totalSinIva") ?? respaldoLocal?.totalSinIva ?? "0.00";
  const metodoDePago =
    enrutador.get("metodoPago") ?? respaldoLocal?.metodoPago ?? "";
  const cedulaDeCliente =
    enrutador.get("cedulaDeCliente") ?? respaldoLocal?.cedulaDeCliente ?? "";
  const nombreDeCliente =
    enrutador.get("nombreCliente") ?? respaldoLocal?.nombreCliente ?? "";
  const apellidoDeCliente =
    enrutador.get("apellidoCliente") ?? respaldoLocal?.apellidoCliente ?? "";
  const nombreDeUsuario =
    enrutador.get("nombreDeUsuario") ?? respaldoLocal?.nombreDeUsuario ?? "";
  const tipoDocumentacion =
    enrutador.get("tipoDocumentacion") ??
    respaldoLocal?.tipoDocumentacion ??
    "V";

  const listaParams = enrutador.getAll("elementos");
  const primerValorElementos = listaParams.length > 0 ? listaParams[0] : "";

  const elementos = useMemo(
    () => parsearElementosUrl(primerValorElementos, respaldoLocal),
    [primerValorElementos, respaldoLocal],
  );

  const totalSinIvaNum = useMemo(
    () => convertirNumeroMonto(totalSinIvaRaw, 0),
    [totalSinIvaRaw],
  );
  const totalConIvaNum = useMemo(
    () => convertirNumeroMonto(totalConIvaRaw, 0),
    [totalConIvaRaw],
  );

  useEffect(() => {
    if (enviadaRef.current) return;
    const tieneDatos =
      elementos.length > 0 &&
      (Boolean(nombreDeCliente) || Boolean(cedulaDeCliente));
    if (!tieneDatos) return;

    enviadaRef.current = true;

    const cedulaLimpia = String(cedulaDeCliente || "").replace(/[^\d]/g, "");
    const payloadFactura = {
      datos: elementos,
      elementos,
      nombreCliente: nombreDeCliente,
      apellidoCliente: apellidoDeCliente,
      nombreUsuario: nombreDeUsuario,
      cedulaCliente: cedulaLimpia,
      cedulaDeCliente: cedulaDeCliente,
      tipoDocumentacion: tipoDocumentacion,
      metodoDePago: metodoDePago,
      metodoPago: metodoDePago,
      cantidadTotal: cantidadTotal,
      totalSinIva: totalSinIvaNum,
      totalConIva: totalConIvaNum,
      fecha: new Date().toISOString(),
    };

    guardarFacturaEnRespaldoLocal(payloadFactura);

    (async () => {
      try {
        await fetch({
          url: "/API/factura",
          method: "POST",
          body: payloadFactura,
        });
      } catch {}
    })();
  }, [
    elementos,
    nombreDeCliente,
    apellidoDeCliente,
    nombreDeUsuario,
    cedulaDeCliente,
    tipoDocumentacion,
    metodoDePago,
    cantidadTotal,
    totalSinIvaNum,
    totalConIvaNum,
  ]);

  const finalizar = () => {
    const usuarioQuery = encodeURIComponent(JSON.stringify(nombreDeUsuario));
    enrutadorLink.push(`/cliente-registrado?nombredeusuario=${usuarioQuery}`);
  };

  return (
    <section className={styles.body}>
      <section className={styles.contenedorPrincipal}>
        <h1 className={`${styles.tituloH1} ${styles.h1}`}>Factura.</h1>
        <section className={styles.titulosContenedor}>
          <h1 className={`${styles.titulo} ${styles.h1}`}>
            Cliente: {`${nombreDeCliente} ${apellidoDeCliente}`.trim()}
          </h1>
          <h1 className={`${styles.titulo} ${styles.h1}`}>
            Cédula:{" "}
            {cedulaDeCliente
              ? `${tipoDocumentacion} - ${cedulaDeCliente}`
              : tipoDocumentacion}
          </h1>
          <h1 className={`${styles.titulo} ${styles.h1}`}>
            Establecimiento: Porfiados &reg;
          </h1>
          {metodoDePago && (
            <h1 className={`${styles.titulo} ${styles.h1}`}>
              Método de Pago: {metodoDePago}
            </h1>
          )}
        </section>
        <article className={styles.tablaContenedor}>
          <table className={styles.table}>
            <thead>
              <tr className={styles.tr}>
                <th className={styles.th}>Codigo de Producto</th>
                <th className={styles.th}>Nombre del Producto</th>
                <th className={styles.cantidad}>Cantidad de Productos</th>
                <th className={styles.th}>Precio</th>
              </tr>
            </thead>
            <tbody>
              {elementos.map((elemento, index) => (
                <tr key={`${elemento.codigo || "item"}-${index}`}>
                  <td className={styles.td}>{elemento.codigo}</td>
                  <td className={styles.td}>{elemento.nombre}</td>
                  <td className={`${styles.td} ${styles.cantidad}`}>
                    <p className={styles.textoCantidad}>{elemento.cantidad}</p>
                  </td>
                  <td className={styles.td}>
                    {`${formatearMontoVE(elemento.precio)} US$`}
                  </td>
                </tr>
              ))}
              <tr>
                <td className={styles.td}>Cantidad Total</td>
                <td
                  className={styles.celdasSinBordes}
                  style={{ borderBottom: "2px solid #eeeeee" }}
                ></td>
                <td
                  className={styles.celdasSinBordes}
                  style={{ borderBottom: "2px solid #eeeeee" }}
                >
                  {cantidadTotal}
                </td>
                <td
                  className={styles.celdasSinBordesTotal}
                  style={{ borderBottom: "2px solid #eeeeee" }}
                ></td>
              </tr>
              <tr>
                <td className={styles.td} style={{ wordBreak: "break-word" }}>
                  Impuestos [IVA]
                </td>
                <td className={styles.celdasSinBordes}></td>
                <td className={styles.celdasSinBordes}></td>
                <td className={styles.celdasSinBordesTotal}>+ 16%</td>
              </tr>
              <tr>
                <td className={styles.td} style={{ padding: "14px 0" }}>
                  Total a Pagar
                </td>
                <td
                  className={styles.celdasSinBordes}
                  style={{ borderTop: "2px solid #eeeeee" }}
                >
                  {`Precio Neto: ${formatearMontoVE(totalSinIvaNum)} US$`}
                </td>
                <td
                  className={styles.celdasSinBordes}
                  style={{ borderTop: "2px solid #eeeeee" }}
                ></td>
                <td
                  className={styles.celdasSinBordesTotal}
                  style={{ borderTop: "2px solid #eeeeee" }}
                >
                  Total:{" "}
                  <span style={{ color: "#00ff00", fontSize: "15px" }}>
                    {`${formatearMontoVE(totalConIvaNum)} US$`}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </article>
        <section className={styles.contenedorFlex}>
          <h1 className={`${styles.tituloFactura} ${styles.h1}`}>
            Facturado Por: {nombreDeUsuario}
          </h1>
          <button
            type="button"
            className={styles.botonFactura}
            onClick={() => window.print()}
          >
            Imprimir Factura
          </button>
          <button
            type="button"
            className={styles.botonFactura}
            onClick={finalizar}
          >
            Finalizar Facturación
          </button>
        </section>
      </section>
    </section>
  );
};

const Factura = () => {
  return (
    <Suspense fallback={<section className={styles.body}>Cargando...</section>}>
      <FacturaContenido />
    </Suspense>
  );
};

export default Factura;
