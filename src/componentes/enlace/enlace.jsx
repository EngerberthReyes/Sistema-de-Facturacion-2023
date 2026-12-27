"use client";

import Link from "next/link";
import Image from "next/image";
import stylesIndex from "../../app/styles-index.module.css";
import styleClienteRegistrado from "../../app/cliente-registrado/styles-clienteregistrado.module.css";
import styleClienteNoRegistrado from "../../app/registro-de-cliente/styles-registrodecliente.module.css";
import stylesFacturar from "../../app/facturar/styles-facturar.module.css";

export const EnlaceIngresarCliente = () => {
  return (
    <Link href="/cliente-registrado">
      <button type="button" className={stylesIndex.botonEnviar}>
        Ingresar
      </button>
    </Link>
  );
};

export const EnlaceIngresarClienteDos = () => {
  return (
    <Link href="/cliente-registrado">
      <button type="button" className={styleClienteNoRegistrado.btnEnviar}>
        Registrar
      </button>
    </Link>
  );
};

export const NuevoClienteLink = () => {
  return (
    <Link href="/registro-de-cliente">
      <button
        type="button"
        className={styleClienteNoRegistrado.botonRegcliente}
      >
        ¿Nuevo Cliente?
      </button>
    </Link>
  );
};

export const EnlaceIngresarFacturar = () => {
  return (
    <Link href="/facturar">
      <button
        type="button"
        className={`${styleClienteRegistrado.botonEnviar} ${styleClienteRegistrado.botonFactura}`}
      >
        Ingresar
      </button>
    </Link>
  );
};

export const EnlaceVolverFacturar = () => {
  return (
    <Link href="/facturar">
      <button type="button" className={stylesFacturar.botonFactura}>
        Volver a la Facturación
      </button>
    </Link>
  );
};

export const EnlaceRegistrado = () => {
  return (
    <Link href="/cliente-registrado">
      <button
        type="button"
        className={styleClienteNoRegistrado.botonRegcliente}
      >
        ¿Cliente Ya Registrado?
      </button>
    </Link>
  );
};

export const VolverRegistroCliente = ({ nombreDeUsuario }) => {
  const destino = nombreDeUsuario
    ? `/cliente-registrado?nombredeusuario=${encodeURIComponent(
        JSON.stringify(nombreDeUsuario),
      )}`
    : "/cliente-registrado";

  return (
    <Link className={stylesFacturar.dropdownLink} href={destino}>
      <Image
        width={20}
        height={20}
        alt="projects.svg"
        src="/IMG/SVG/projects.svg"
        className={stylesFacturar.dropdownIcon}
      />
      <span className={stylesFacturar.dropdownSpan}>
        Volver a Cliente Ya Registrado
      </span>
    </Link>
  );
};

export const ListadoCodigos = () => {
  return (
    <Link className={stylesFacturar.dropdownLink} href="/lista-de-codigos">
      <Image
        width={20}
        height={20}
        alt="projects.svg"
        src="/IMG/SVG/projects.svg"
        className={stylesFacturar.dropdownIcon}
      />
      <span className={stylesFacturar.dropdownSpan}>Listado de Codigos</span>
    </Link>
  );
};

export const CerrarSesionMenu = () => {
  return (
    <Link className={stylesFacturar.dropdownLink} href="/">
      <Image
        width={20}
        height={20}
        alt="exit.png"
        src="/IMG/SVG/exit.png"
        className={stylesFacturar.dropdownIcon}
      />
      <span className={stylesFacturar.dropdownSpan}>Cerrar Sesión</span>
    </Link>
  );
};

export const EnlaceCerrarSesion = () => {
  return (
    <Link href="/">
      <button
        type="button"
        className={styleClienteNoRegistrado.botonRegcliente}
      >
        Cerrar Sesión
      </button>
    </Link>
  );
};

export const EnlaceFactura = () => {
  return (
    <Link href="/factura">
      <button
        type="button"
        name="facturar"
        className={stylesIndex.botonEnviar}
        style={{ width: "14rem" }}
      >
        Facturar
      </button>
    </Link>
  );
};
