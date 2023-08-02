import Link from "next/link";
import Image from "next/image";

export function EnlaceIngresarCliente() {
  return (
    <Link href='/cliente-registrado'>
      <button class="boton-enviar">Ingresar</button>
    </Link>
  );
}

export function EnlaceIngresarClienteDos() {
  return (
    <Link href='/cliente-registrado'>
      <button class="btn-enviar">Ingresar</button>
    </Link>
  );
}

export function NuevoClienteLink() {
    return (
    <Link href='/registro-de-cliente'>
      <button class="boton-regcliente">¿Nuevo Cliente?</button>
    </Link>
  );
} 

export function EnlaceIngresarFacturar() {
  return (
    <Link href='/facturar'>
      <button class="boton-enviar boton-factura">Ingresar</button>
    </Link>
  );
}

export function EnlaceRegistrado() {
  return (
    <Link href='/cliente-registrado'>
      <button class="boton-regcliente">¿Cliente Ya Registrado?</button>
    </Link>
  );
}

export function ListadoCodigos() {
  return (
    <Link class='dropdown-link' style={{ textDecoration: 'none' }} href='/listadecodigos'>
                 <Image
                    width={20}
                    height={20}
                    alt='projects.svg'
                    src='/IMG/SVG/projects.svg'
                    class='dropdown-icon'
                  />
      <span class="dropdown-span" style={{ color: 'rgb(184, 187, 191)' }}>Listado de Codigos</span>
    </Link>
  );
}

export function CerrarSesionMenu() {
  return (
    <Link class='dropdown-link' style={{ textDecoration: 'none' }} href='/'>
                      <Image
                    width={20}
                    height={20}
                    alt='exit.png'
                    src='/IMG/SVG/exit.png'
                    class='dropdown-icon'
                  />
      <span class="dropdown-span" style={{ color: 'rgb(184, 187, 191)' }}>Cerrar Sesion</span>
    </Link>
  );
}

export function EnlaceCerrarSesion() {
    return (
    <Link href='/'>
      <button class='boton-regcliente'>Cerrar Sesion</button>
    </Link>
  );
}