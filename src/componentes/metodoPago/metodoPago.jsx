"use client";

import styles from "../../app/facturar/styles-facturar.module.css";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const CLAVE_FACTURA_ACTUAL = "factura_actual";
const CLAVE_FACTURAS_LOCAL = "facturas_local";

const guardarFacturaEnLocalStorage = (datosFactura) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      CLAVE_FACTURA_ACTUAL,
      JSON.stringify(datosFactura),
    );
    const historial = JSON.parse(
      window.localStorage.getItem(CLAVE_FACTURAS_LOCAL) || "[]",
    );
    const listaSegura = Array.isArray(historial) ? historial : [];
    listaSegura.push(datosFactura);
    window.localStorage.setItem(
      CLAVE_FACTURAS_LOCAL,
      JSON.stringify(listaSegura),
    );
  } catch {}
};

const MetodoPago = ({
  register,
  elementos = [],
  cantidadTotal = "00",
  totalConIva = "0.00",
  totalSinIva = "0.00",
  cedulaDeCliente = "",
  nombreDeUsuario = "",
  tipoDocumentacion = "V",
  nombreCliente = "",
  apellidoCliente = "",
}) => {
  const [checkboxSiChecked, setCheckboxSiChecked] = useState(false);
  const [checkboxNoChecked, setCheckboxNoChecked] = useState(false);
  const [deshabilitarBotonFacturar, setDeshabilitarBotonFacturar] =
    useState(true);

  const [checkboxUnoChecked, setCheckboxUnoChecked] = useState(false);
  const [checkboxDosChecked, setCheckboxDosChecked] = useState(false);
  const [checkboxTresChecked, setCheckboxTresChecked] = useState(false);
  const [metodoSelecionado, setMetodoSelecionado] = useState(null);

  const registroSeguro = (nombreCampo, opciones = {}) =>
    typeof register === "function" ? register(nombreCampo, opciones) : {};

  const resetearConfirmacionPago = () => {
    setCheckboxSiChecked(false);
    setCheckboxNoChecked(false);
    setDeshabilitarBotonFacturar(true);
  };

  const handleChangeCheckBoxMetodo = (e) => {
    const { id, checked } = e.target;

    if (id === "checkboxUno") {
      setCheckboxUnoChecked(checked);
      setCheckboxDosChecked(false);
      setCheckboxTresChecked(false);
      setMetodoSelecionado(checked ? "Tarjeta" : null);
    } else if (id === "checkboxDos") {
      setCheckboxUnoChecked(false);
      setCheckboxDosChecked(checked);
      setCheckboxTresChecked(false);
      setMetodoSelecionado(checked ? "Pagomovil" : null);
    } else if (id === "checkboxTres") {
      setCheckboxUnoChecked(false);
      setCheckboxDosChecked(false);
      setCheckboxTresChecked(checked);
      setMetodoSelecionado(checked ? "Divisas" : null);
    }

    if (!checked) {
      resetearConfirmacionPago();
    }
  };

  const handleChangeCheckBoxPago = (e) => {
    const { value, checked } = e.target;

    if (value === "Si") {
      setCheckboxSiChecked(checked);
      setCheckboxNoChecked(false);
      setDeshabilitarBotonFacturar(!checked);
    } else if (value === "No") {
      setCheckboxNoChecked(checked);
      setCheckboxSiChecked(false);
      setDeshabilitarBotonFacturar(true);
    }
  };

  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setVisible((visibilidad) => !visibilidad);
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  const enrutadorFactura = useRouter();

  const enrutador = () => {
    if (!metodoSelecionado || !checkboxSiChecked) return;

    const datosFactura = {
      elementos,
      cantidadTotal: String(cantidadTotal ?? "00"),
      totalConIva: String(totalConIva ?? "0.00"),
      totalSinIva: String(totalSinIva ?? "0.00"),
      cedulaDeCliente: String(cedulaDeCliente ?? ""),
      nombreCliente: String(nombreCliente ?? ""),
      apellidoCliente: String(apellidoCliente ?? ""),
      nombreDeUsuario: String(nombreDeUsuario ?? ""),
      tipoDocumentacion: String(tipoDocumentacion ?? "V"),
      metodoPago: metodoSelecionado,
      pagoRealizado: true,
      fecha: new Date().toISOString(),
    };

    guardarFacturaEnLocalStorage(datosFactura);

    const query = new URLSearchParams({
      elementos: JSON.stringify(elementos),
      cantidadTotal: String(cantidadTotal ?? "00"),
      totalConIva: String(totalConIva ?? "0.00"),
      totalSinIva: String(totalSinIva ?? "0.00"),
      cedulaDeCliente: String(cedulaDeCliente ?? ""),
      nombreCliente: String(nombreCliente ?? ""),
      apellidoCliente: String(apellidoCliente ?? ""),
      nombreDeUsuario: String(nombreDeUsuario ?? ""),
      tipoDocumentacion: String(tipoDocumentacion ?? "V"),
      metodoPago: String(metodoSelecionado),
    });

    enrutadorFactura.push(`/factura?${query.toString()}`);
  };

  const hayMetodoSeleccionado =
    checkboxUnoChecked || checkboxDosChecked || checkboxTresChecked;

  return (
    <>
      {elementos.length === 0 && (
        <h1
          className={styles.textoEsperaDeProductos}
          style={{ visibility: visible ? "visible" : "hidden" }}
        >
          En Espera de Productos...
        </h1>
      )}

      {elementos.length > 0 && (
        <section className={styles.containerOpacidad}>
          <h1 className={styles.tituloMetodoPago}>Metodo de Pago</h1>
          <section className={styles.contenedorMetodoPago}>
            <input
              {...registroSeguro("metodo", { required: false })}
              onChange={handleChangeCheckBoxMetodo}
              id="checkboxUno"
              className={styles.input}
              type="checkbox"
              value="Tarjeta"
              checked={checkboxUnoChecked}
            />
            <label htmlFor="checkboxUno" className={styles.label}>
              Tarjeta
            </label>

            <input
              {...registroSeguro("metodo", { required: false })}
              onChange={handleChangeCheckBoxMetodo}
              id="checkboxDos"
              className={styles.input}
              type="checkbox"
              value="Pagomovil"
              checked={checkboxDosChecked}
            />
            <label htmlFor="checkboxDos" className={styles.label}>
              Pagomovil
            </label>

            <input
              {...registroSeguro("metodo", { required: false })}
              onChange={handleChangeCheckBoxMetodo}
              id="checkboxTres"
              className={styles.input}
              type="checkbox"
              value="Divisas"
              checked={checkboxTresChecked}
            />
            <label htmlFor="checkboxTres" className={styles.label}>
              Divisas
            </label>
          </section>
        </section>
      )}

      {hayMetodoSeleccionado && elementos.length > 0 && (
        <>
          <section className={styles.containerOpacidad}>
            <h1 className={styles.tituloPago}>¿El Cliente Realizo el Pago?</h1>
            <section className={styles.contenedorPago}>
              <input
                {...registroSeguro("pagoUno", { required: false })}
                onChange={handleChangeCheckBoxPago}
                id="checkboxSi"
                className={styles.input}
                type="checkbox"
                value="Si"
                checked={checkboxSiChecked}
              />
              <label htmlFor="checkboxSi" className={styles.labelPago}>
                Si
              </label>

              <input
                {...registroSeguro("pagoDos", { required: false })}
                onChange={handleChangeCheckBoxPago}
                id="checkboxNo"
                className={styles.input}
                type="checkbox"
                value="No"
                checked={checkboxNoChecked}
              />
              <label htmlFor="checkboxNo" className={styles.labelPago}>
                No
              </label>
            </section>
          </section>

          <button
            name="facturar"
            id="botonFacturar"
            type="button"
            className={styles.botonFactura}
            style={{ width: "14rem" }}
            disabled={deshabilitarBotonFacturar}
            onClick={enrutador}
          >
            Facturar
          </button>
        </>
      )}
    </>
  );
};

export default MetodoPago;
