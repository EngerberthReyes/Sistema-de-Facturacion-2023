"use client";

import Image from "next/image";
import head from "next/head";
import styles from "./styles-facturar.module.css";
import Reloj from "@/components/fecha/Fecha.jsx";
import {
  ListadoCodigos,
  CerrarSesionMenu,
  VolverRegistroCliente,
} from "@/components/enlace/enlace.jsx";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

export default function Facturar() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  const enturador = useRouter();

  const onSubmit = handleSubmit((data) => {
    console.log(data);

    enturador.push("/factura");
  });

  console.log(errors);

  const detruirSesion = () => enturador.push("/");

const [disableButton, setDisableButton] = useState(true);
const [checkedElements, setCheckedElements] = useState([]);
const [disableButtonPago, setDisableButtonPago] = useState(true);
const [checkedElementsPago, setCheckedElementsPago] = useState([]);

const cancelarFacturar = () => {
    setDisableButton(true)
 
}

const handleChangeCheckBoxMetodo = (e) => {
  const value = e.target.value;
  let updatedCheckedElements = [];

  if (checkedElements.includes(value)) {
    updatedCheckedElements = checkedElements.filter((element) => element !== value);
  } else {
    updatedCheckedElements = [...checkedElements, value];
  }

  setCheckedElements(updatedCheckedElements);

  if (updatedCheckedElements.length >= 2) {
    setDisableButton(true);
  } else {
    setDisableButton(false);
  }
};

const handleChangeCheckBoxPago = (e) => {
  const value = e.target.value;
  let updatedCheckedElementsPago = [];

  if (checkedElementsPago.includes(value)) {
    updatedCheckedElementsPago = checkedElementsPago.filter((element) => element !== value);
  } else {
    updatedCheckedElementsPago = [...checkedElementsPago, value];
  }

  setCheckedElementsPago(updatedCheckedElementsPago);

  if (updatedCheckedElementsPago.length >= 1) {
    setDisableButtonPago(false);
  } else {
    setDisableButtonPago(true);
  }
};



  return (
    <>
      <head>
        <title>Facturación - Sistema de Facturación</title>
        <link rel="favicon" href="/icon.png" type="image/png" />
      </head>
      <body className={styles.body}>
        <header className={styles.header}>
          <nav className={styles.navegacion}>
            <section className={styles.navegacionContenedor}>
              <h1 className={styles.navegacionTitulo}>Facturación. &copy;</h1>
              <a href="#menu" className={styles.navegacionMenu}>
                <Image
                  width={20}
                  height={20}
                  alt="menu.svg"
                  src="/IMG/SVG/menu.svg"
                  className={styles.navIcon}
                />
              </a>
              <a
                href="#"
                className={`${styles.navegacionMenu} ${styles.navegacionMenuSegundo}`}
              >
                <Image
                  width={20}
                  height={20}
                  alt="close.svg"
                  src="/IMG/SVG/close.svg"
                  className={styles.navegacionIcono}
                />
              </a>
              <ul className={styles.dropdown} id="menu">
                <li className={styles.dropdownLista}>
                  <VolverRegistroCliente />
                </li>
                <li className={styles.dropdownLista}>
                  <ListadoCodigos />
                </li>
                <li className={styles.dropdownLista}>
                  <a
                    className={styles.dropdownLink}
                    styleClienteRegistrado={{ textDecoration: "none" }}
                    href="/"
                  >
                    <Image
                      width={20}
                      height={20}
                      alt="exit.png"
                      src="/IMG/SVG/exit.png"
                      className={styles.dropdownIcon}
                    />
                    <span
                      className={styles.dropdownSpan}
                      styleClienteRegistrado={{ color: "rgb(184, 187, 191)" }}
                    >
                      <form method="POST" onSubmit={detruirSesion}>
                        <button>Cerrar Sesión</button>
                      </form>
                    </span>
                  </a>
                </li>
              </ul>
            </section>
          </nav>
        </header>
        <section className={styles.contenedorPosteriorDatos}>
          <h2 className={styles.tituloPosterior}>Usuario:</h2>
          <h2 className={styles.tituloPosterior}>Cliente:</h2>
          <h2 className={styles.tituloPosterior}>C.I - Cliente:</h2>
        </section>
        <section className={styles.contenedorPosteriorFecha}>
          <h2 className={styles.tituloPosterior}>
            Establecimiento: Porfiados &reg;
          </h2>
          <Reloj />
        </section>
        <section className={styles.contenedorPrincipal}>
          <article className={styles.productoContenedor}>
            <input
              className={`${styles.input} ${styles.contenedorPosteriorInput}`}
              id="buscador"
              type="text"
              placeholder="Buscar Productos y/o Codigo del Producto..."
            />
            <article className={styles.marcoProducto}>
              <a
                className={`${styles.linkProducto} ${styles.producto}`}
                href="./registrodeproducto.html"
              >
                <section className={styles.gridCuadradoProductoAgregar}>
                  <Image
                    className={styles.imgProducto}
                    src="/IMG/Banner/Patron.png"
                    width={200}
                    height={200}
                    alt="Agregar Producto.png"
                  />
                  <p className={styles.pTituloProducto}>Agregar Producto</p>
                </section>
              </a>
              <a
                className={`${styles.linkProducto} ${styles.producto}`}
                href="./registrodeproducto.html"
              >
                <section className={styles.gridCuadradoProducto}>
                  <Image
                    className={styles.imgProducto}
                    src="/IMG/Productos-Img/Muerte.jpg"
                    width={200}
                    height={200}
                    alt="Muerte.jpg"
                  />
                  <h4 className={styles.h4}>Producto: Muerte</h4>
                  <h4 className={styles.h4}>[Album Musical]</h4>
                  <p className={styles.pTituloProducto}>Disco CD [Original]</p>
                  <p className={styles.pTituloProducto}>Precio: 1$</p>
                  <p className={styles.pTituloProducto}>Codigo: Code-01</p>
                </section>
              </a>
              <a
                className={`${styles.linkProducto} ${styles.producto}`}
                href="./registrodeproducto.html"
              >
                <section className={styles.gridCuadradoProducto}>
                  <Image
                    className={styles.imgProducto}
                    src="/IMG/Productos-Img/Vida.jpg"
                    width={200}
                    height={200}
                    alt="Vida.jpg"
                  />
                  <h4 className={styles.h4}>Producto: Vida</h4>
                  <h4 className={styles.h4}>[Album Musica]</h4>
                  <p className={styles.pTituloProducto}>Disco CD [Original]</p>
                  <p className={styles.pTituloProducto}>Precio: 1$</p>
                  <p className={styles.pTituloProducto}>Codigo: Code-02</p>
                </section>
              </a>
              <a
                className={`${styles.linkProducto} ${styles.producto}`}
                href="Porfiado"
              >
                <section className={styles.gridCuadradoProducto}>
                  <Image
                    className={styles.imgProducto}
                    src="/IMG/Productos-Img/Porfiado.jpg"
                    width={200}
                    height={200}
                    alt="Porfiado.jpg"
                  />
                  <h4 className={styles.h4}>Producto: Porfiado</h4>
                  <h4 className={styles.h4}>[Album Musical]</h4>
                  <p className={styles.pTituloProducto}>
                    Disco Vinilo [Original]
                  </p>
                  <p className={styles.pTituloProducto}>Precio: 40$</p>
                  <p className={styles.pTituloProducto}>Codigo: Code-03</p>
                </section>
              </a>
              <a
                className={`${styles.linkProducto} ${styles.producto}`}
                href="./registrodeproducto.html"
              >
                <section className={styles.gridCuadradoProducto}>
                  <Image
                    className={styles.imgProducto}
                    src="/IMG/Productos-Img/SX Vintage ST 57 Vintage.png"
                    width={200}
                    height={200}
                    alt="SX Vintage ST 57 Vintage.png"
                  />
                  <h4 className={styles.h4}>Producto:</h4>
                  <h4 className={styles.h4}>SX Vintage ST 57</h4>
                  <h4 className={styles.h4}>Vintage</h4>
                  <p className={styles.pTituloProducto}>Precio: 250$</p>
                  <p className={styles.pTituloProducto}>Codigo: Code-04</p>
                </section>
              </a>
              <a
                className={`${styles.linkProducto} ${styles.producto}`}
                href="./Descripciones/Bateria.html"
              >
                <section className={styles.gridCuadradoProducto}>
                  <Image
                    className={styles.imgProducto}
                    src="/IMG/Productos-Img/Bateria.jpg"
                    width={200}
                    height={200}
                    alt="Bateria.jpg"
                  />
                  <h4 className={styles.h4}>Producto: Bateria</h4>
                  <p className={styles.pTituloProducto}>Precio: 473$</p>
                  <p className={styles.pTituloProducto}>Codigo: Code-05</p>
                </section>
              </a>
              <a
                className={`${styles.linkProducto} ${styles.producto}`}
                href="./Descripciones/Piano.html"
              >
                <section className={styles.gridCuadradoProducto}>
                  <Image
                    className={styles.imgProducto}
                    src="/IMG/Productos-Img/Piano.jpg"
                    width={200}
                    height={200}
                    alt="Piano.jpg"
                  />
                  <h4 className={styles.h4}>Producto:</h4>
                  <h4 className={styles.h4}>Piano</h4>
                  <p className={styles.pTituloProducto}>Precio: 760$</p>
                  <p className={styles.pTituloProducto}>Codigo: Code-06</p>
                </section>
              </a>
              <a
                className={`${styles.linkProducto} ${styles.producto}`}
                href="Descripciones/Microfono.html"
              >
                <section className={styles.gridCuadradoProducto}>
                  <Image
                    className={styles.imgProducto}
                    src="/IMG/Productos-Img/Microfono.jpg"
                    width={200}
                    height={200}
                    alt="Microfono.jpg"
                  />
                  <h4 className={styles.h4}>Producto:</h4>
                  <h4 className={styles.h4}>Microfono</h4>
                  <p className={styles.pTituloProducto}>Precio: 100$</p>
                  <p className={styles.pTituloProducto}>Codigo: Code-07</p>
                </section>
              </a>
              <a
                className={`${styles.linkProducto} ${styles.producto}`}
                href="./Descripciones/Trompeta.html"
              >
                <section className={styles.gridCuadradoProducto}>
                  <Image
                    className={styles.imgProducto}
                    src="/IMG/Productos-Img/Trompeta.jpg"
                    width={200}
                    height={200}
                    alt="Trompeta.jpg"
                  />
                  <h4 className={styles.h4}>Producto: Trompeta</h4>
                  <p className={styles.pTituloProducto}>Precio: 820$</p>
                  <p className={styles.pTituloProducto}>Codigo: Code-08</p>
                </section>
              </a>
            </article>
          </article>
          <article className={styles.tablaContenedor}>
            <form method="POST" onSubmit={onSubmit} htmlFor="facturar">
              <table className={styles.table}>
                <thead>
                  <tr className={styles.tr}>
                    <th className={styles.th}>Codigo</th>
                    <th className={styles.th}>Nombre del Producto</th>
                    <th className={styles.cantidad}>Cantidad</th>
                    <th className={styles.th}>Precio</th>
                    <th className={styles.th}>Eliminar</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>1</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>0</p>
                      <button className={styles.incremento}>+</button>
                    </td>
                    <td className={styles.td}>1.000$</td>
                    <td className={`${styles.td} ${styles.celdaEspecial}`}>
                      <Image
                        alt="xd"
                        className={styles.imgQuitar}
                        width={20}
                        height={20}
                        src="/IMG/SVG/x-square.svg"
                      />
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>IVA</td>
                    <td
                      className={`${styles.td} ${styles.celdasSinBordes}`}
                    ></td>
                    <td
                      className={`${styles.td} ${styles.celdasSinBordes}`}
                    ></td>
                    <td
                      className={`${styles.td} ${styles.celdasSinBordesTotal}`}
                    >
                      16%
                    </td>
                  </tr>
                  <tr className={styles.tr}>
                    <td className={styles.td}>Total</td>
                    <td
                      className={`${styles.td} ${styles.celdasSinBordes}`}
                    ></td>
                    <td
                      className={`${styles.td} ${styles.celdasSinBordes}`}
                    ></td>
                    <td
                      className={`${styles.td} ${styles.celdasSinBordesTotal}`}
                    >
                      Total
                    </td>
                  </tr>
                </tbody>
              </table>
              <section className={styles.containerOpacidad}>
                <h1 className={styles.tituloMetodoPago}>Metodo de Pago</h1>
                <section className={styles.contenedorMetodoPago}>

                  
                    <input
                      {...register("metodo", {
                        required: {
                          value: true,
                        },
                      })}
                       onChange={handleChangeCheckBoxMetodo}
                      id="checkboxUno"
                      className={styles.input}
                      type="checkbox"
                      value="Tarjeta"
                    />
<label htmlFor="checkboxUno" className={styles.label}>Tarjeta</label>
                  
                    <input
                      {...register("metodo", {
                        required: {
                          value: true,
                        },
                      })}
                     onChange={handleChangeCheckBoxMetodo}
                      id="checkboxDos"
                      className={styles.input}
                      type="checkbox"
                      value="Pagomovil"
                    />
                    <label htmlFor="checkboxDos" className={styles.label}>Pagomovil</label>
                    <input
                      {...register("metodo", {
                        required: {
                          value: true,
                        },
                      })}
                      onChange={handleChangeCheckBoxMetodo}
                      id="checkboxTres"
                      className={styles.input}
                      type="checkbox"
                      value="Divisa"
                    />
                    <label htmlFor="checkboxTres" className={styles.label}>Divisa</label>
                </section>
                {errors.metodo && (
                  <p className={styles.errorInput}>
                    Debe Seleccionar Un Metodo de Pago.
                  </p>
                )}
              </section>

              <section className={styles.containerOpacidad}>
                <h1 className={styles.tituloPago}>
                  ¿El Cliente Realizo el Pago?
                </h1>
                <section className={styles.contenedorPago}>
                  
                    <input
                      {...register("pagoUno", {
                        required: {
                          value: true,
                        },
                      })}
                      onChange={handleChangeCheckBoxPago}
                      id="checkboxSi"
                      className={styles.input}
                      type="checkbox"
                      value="Si"
                    />
                    <label htmlFor="checkboxSi" className={styles.labelPago}>Si</label>
                 
                    <input

                      {...register("pagoDos", {
                        required: false,
                      })}
                                          onClick={cancelarFacturar}
                      id="checkboxNo"
                      className={styles.input}
                      type="checkbox"
                      value="No"     
                    />
                     <label htmlFor="checkboxNo" className={styles.labelPago}>No</label>
                </section>
                                {watch("pagoDos") === "No" && (
                  <p className={styles.errorInput}>
                    El Cliente No Ha Cancelado Su Compra y Por Favor No Tenga Ambas Opciones Estan Marcadas.
                  </p>
                )}
              </section>
              <button
                name="facturar"
                className={styles.botonFactura}
                style={{ width: "14rem" }}
                disabled={disableButton || disableButtonPago}
              >
                Facturar
              </button>
            </form>
          </article>
        </section>
      </body>
    </>
  );
}