import Link from "next/link";
import Image from "next/image";
import stylesIndex from '../../app/styles-index.module.css';
import styleClienteRegistrado from '../../app/cliente-registrado/styles-clienteregistrado.module.css';
import styleClienteNoRegistrado from '../../app/registro-de-cliente/styles-registrodecliente.module.css';
import styleListaDeCodigos from '../../app/lista-de-codigos/styles-listadecodigos.module.css';

export function EnlaceIngresarCliente() {
  return (
    <Link href='/cliente-registrado'>
      <button type="submit" className={stylesIndex.botonEnviar}>Ingresar</button>
    </Link>
  );
}

export function EnlaceIngresarClienteDos() {
  return (
    <Link href='/cliente-registrado'>
      <button type="submit" className={styleClienteNoRegistrado.btnEnviar}>Ingresar</button>
    </Link>
  );
}

export function NuevoClienteLink() {
    return (
    <Link href='/registro-de-cliente'>
      <button type="submit" className={styleClienteNoRegistrado.botonRegcliente}>¿Nuevo Cliente?</button>
    </Link>
  );
} 

export function EnlaceIngresarFacturar() {
  return (
    <Link href='/facturar'>
      <button type="submit" className={`${styleClienteRegistrado.botonEnviar} ${styleClienteRegistrado.botonFactura}`}>Ingresar</button>
    </Link>
  );
}

export function EnlaceVolverFacturar() {
  return (
    <Link href='/facturar'>
      <button type="submit" className={styleListaDeCodigos.botonFactura}>Volver a la Facturación</button>
    </Link>
  );
}

export function EnlaceRegistrado() {
  return (
    <Link href='/cliente-registrado'>
      <button type="submit" className={styleClienteNoRegistrado.botonRegcliente}>¿Cliente Ya Registrado?</button>
    </Link>
  );
}

export function ListadoCodigos() {
  return (
    <Link class='dropdown-link' styleClienteRegistrado={{ textDecoration: 'none' }} href='/listadecodigos'>
                 <Image
                    width={20}
                    height={20}
                    alt='projects.svg'
                    src='/IMG/SVG/projects.svg'
                    class='dropdown-icon'
                  />
      <span class="dropdown-span" styleClienteRegistrado={{ color: 'rgb(184, 187, 191)' }}>Listado de Codigos</span>
    </Link>
  );
}

export function CerrarSesionMenu() {
  return (
    <Link class='dropdown-link' styleClienteRegistrado={{ textDecoration: 'none' }} href='/'>
                      <Image
                    width={20}
                    height={20}
                    alt='exit.png'
                    src='/IMG/SVG/exit.png'
                    class='dropdown-icon'
                  />
      <span class="dropdown-span" styleClienteRegistrado={{ color: 'rgb(184, 187, 191)' }}>Cerrar Sesion</span>
    </Link>
  );
}

export function EnlaceCerrarSesion() {
    return (
    <Link href='/'>
      <button type="submit" className={styleClienteNoRegistrado.botonRegcliente}>Cerrar Sesion</button>
    </Link>
  );
}