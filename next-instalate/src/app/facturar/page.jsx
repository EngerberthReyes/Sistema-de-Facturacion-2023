'use client';

import Image from 'next/image';
import head from 'next/head';
import styles from './styles-facturar.module.css';
import Reloj from '@/components/fecha/Fecha.jsx';
import {
  ListadoCodigos,
  VolverRegistroCliente,
} from '@/components/enlace/enlace.jsx';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';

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

    enturador.push('/factura');
  });

  console.log(errors);

  const detruirSesion = () => enturador.push('/');

  const [disableButton, setDisableButton] = useState(true);
  const [checkedElements, setCheckedElements] = useState([]);
  const [disableButtonPago, setDisableButtonPago] = useState(true);
  const [checkedElementsPago, setCheckedElementsPago] = useState([]);

  const cancelarFactura = () => {
    setDisableButton(true);
  };

  const handleChangeCheckBoxMetodo = (e) => {
    const value = e.target.value;
    let updatedCheckedElements = [];

    if (checkedElements.includes(value)) {
      updatedCheckedElements = checkedElements.filter(
        (element) => element !== value
      );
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
      updatedCheckedElementsPago = checkedElementsPago.filter(
        (element) => element !== value
      );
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

  // useState - Incrementador y obtener datos del producto

  const [elementos, setElementos] = useState([]);
  const [contador, setContador] = useState(0);
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [codigo, setCodigo] = useState('');

  const agregarElemento = (event) => {
    const nombreElemento = event.currentTarget.getAttribute('data-nombre');
    const codigoElemento = event.currentTarget.getAttribute('data-codigo');
    const precioElemento = event.currentTarget.getAttribute('data-precio');

    setNombre(nombreElemento);
    setPrecio(precioElemento);
    setCodigo(codigoElemento);

    const elementoNuevo = {
      nombre: nombreElemento,
      cantidad: contador,
      codigo: codigoElemento,
      precio: precioElemento
    };

    setElementos([...elementos, elementoNuevo]);
    setContador(0);
    setNombre('');
    setPrecio('');
    setCodigo('');
  };

  const decrementarCantidad = (index) => {
    const nuevosElementos = elementos.map((elemento, i) => {
      if (i === index) {
        return {
          ...elemento,
          cantidad: Math.max(elemento.cantidad - 1, 0),
        };
      }
      return elemento;
    });

    setElementos(nuevosElementos);
  };

  const incrementarCantidad = (index) => {
    const nuevosElementos = elementos.map((elemento, i) => {
      if (i === index) {
        return {
          ...elemento,
          cantidad: elemento.cantidad + 1,
        };
      }
      return elemento;
    });

    setElementos(nuevosElementos);
  };

  useEffect(() => {
    const buscarProducto = (e) => {
      if (e.target.matches("#buscador")) {
        if (e.key === "Escape") e.target.value = "";

        const productos = document.querySelectorAll(".producto");

        productos.forEach((elementoProducto) => {
          elementoProducto.textContent
            .toLowerCase()
            .includes(e.target.value.toLowerCase())
            ? elementoProducto.classList.remove(`${styles.desaparecer}`)
            : elementoProducto.classList.add(`${styles.desaparecer}`);
        });
      }
    };

    document.addEventListener("keyup", buscarProducto);

    return () => {
      document.removeEventListener("keyup", buscarProducto);
    };
  }, []);

  return (
    <>
      <head>
        <title>Facturación - Sistema de Facturación</title>
        <link rel='favicon' href='/icon.png' type='image/png' />
      </head>
      <body className={styles.body}>
        <header className={styles.header}>
          <nav className={styles.navegacion}>
            <section className={styles.navegacionContenedor}>
              <h1 className={styles.navegacionTitulo}>Facturación. &copy;</h1>
              <a href='#menu' className={styles.navegacionMenu}>
                <Image
                  width={20}
                  height={20}
                  alt='menu.svg'
                  src='/IMG/SVG/menu.svg'
                  className={styles.navIcon}
                />
              </a>
              <a
                href='#'
                className={`${styles.navegacionMenu} ${styles.navegacionMenuSegundo}`}
              >
                <Image
                  width={20}
                  height={20}
                  alt='close.svg'
                  src='/IMG/SVG/close.svg'
                  className={styles.navegacionIcono}
                />
              </a>
              <ul className={styles.dropdown} id='menu'>
                <li className={styles.dropdownLista}>
                  <VolverRegistroCliente />
                </li>
                <li className={styles.dropdownLista}>
                  <ListadoCodigos />
                </li>
                <li className={styles.dropdownLista}>
                  <a
                    className={styles.dropdownLink}
                    styleClienteRegistrado={{ textDecoration: 'none' }}
                    href='/'
                  >
                    <Image
                      width={20}
                      height={20}
                      alt='exit.png'
                      src='/IMG/SVG/exit.png'
                      className={styles.dropdownIcon}
                    />
                    <span
                      className={styles.dropdownSpan}
                      styleClienteRegistrado={{ color: 'rgb(184, 187, 191)' }}
                    >
                      <form method='POST' onSubmit={detruirSesion}>
                        <button className={styles.botonCerrarSesion}>
                          Cerrar Sesión
                        </button>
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
              id='buscador'
              type='text'
              placeholder='Buscar Productos y/o Codigo del Producto...'
            />
            <article className={styles.marcoProducto}>
              <section className={`producto ${styles.producto}`}>
                <section className={styles.gridCuadradoProductoAgregar}>
                  <Image
                    className={styles.imgProducto}
                    src='/IMG/Banner/Patron.png'
                    width={200}
                    height={200}
                    alt='Agregar Producto.png'
                  />
                  <p className={styles.TituloProducto}>Agregar Producto</p>
                </section>
              </section>
              <section
             
                className={`producto ${styles.producto}`}
                onClick={agregarElemento}
                data-nombre='Muerte'
                data-precio='1 US$'
                data-codigo='Code-01'
              >
                <section className={`producto ${styles.producto} ${styles.gridCuadradoProducto}`}>
                  <Image
                    className={styles.imgProducto}
                    src='/IMG/Productos-Img/Muerte.jpg'
                    width={200}
                    height={200}
                    alt='Muerte.jpg'
                  />
                  <h4 className={styles.h4}>
                    Producto: <span> Muerte</span>
                  </h4>
                  <h4 className={styles.h4}>[Album Musical]</h4>
                  <p className={styles.TituloProducto}>Disco CD [Original]</p>
                  <p className={styles.TituloProducto}>
                    Precio: <span> 1 US$</span>
                  </p>
                  <p className={styles.TituloProducto}>
                    Codigo: <span> Code-01</span>
                  </p>
                </section>
              </section>
              <section
             
                className={`producto ${styles.producto}`}
                onClick={agregarElemento}
                data-nombre='Vida'
                data-precio='1 US$'
                data-codigo='Code-02'
              >
                <section className={`${styles.producto} ${styles.gridCuadradoProducto}`}>
                  <Image
                    className={styles.imgProducto}
                    src='/IMG/Productos-Img/Vida.jpg'
                    width={200}
                    height={200}
                    alt='Vida.jpg'
                  />
                  <h4 className={styles.h4}>
                    Producto: <span> Vida</span>
                  </h4>
                  <h4 className={styles.h4}>[Album Musical]</h4>
                  <p className={styles.TituloProducto}>Disco CD [Original]</p>
                  <p className={styles.TituloProducto}>
                    Precio: <span> 1 US$</span>
                  </p>
                  <p className={styles.TituloProducto}>
                    Codigo: <span>Code-02</span>
                  </p>
                </section>
              </section>
              <section
             
                className={`producto ${styles.producto}`}
                onClick={agregarElemento}
                data-nombre='Porfiado'
                data-precio='40 US$'
                data-codigo='Code-03'
              >
                <section className={`${styles.producto} ${styles.gridCuadradoProducto}`}>
                  <Image
                    className={styles.imgProducto}
                    src='/IMG/Productos-Img/Porfiado.jpg'
                    width={200}
                    height={200}
                    alt='Porfiado.jpg'
                  />
                  <h4 className={styles.h4}>
                    Producto: <span> Porfiado</span>
                  </h4>
                  <h4 className={styles.h4}>[Album Musical]</h4>
                  <p className={styles.TituloProducto}>
                    Disco Vinilo [Original]
                  </p>
                  <p className={styles.TituloProducto}>
                    Precio:<span> 40 US$</span>
                  </p>
                  <p className={styles.TituloProducto}>
                    Codigo: <span> Code-03</span>
                  </p>
                </section>
              </section>
              <section
             
                className={`producto ${styles.producto}`}
                onClick={agregarElemento}
                data-nombre='SX Vintage ST 57 Vintage'
                data-precio='250 US$'
                data-codigo='Code-04'
              >
                <section className={`${styles.producto} ${styles.gridCuadradoProducto}`}>
                  <Image
                    className={styles.imgProducto}
                    src='/IMG/Productos-Img/SX Vintage ST 57 Vintage.png'
                    width={200}
                    height={200}
                    alt='SX Vintage ST 57 Vintage.png'
                  />
                  <h4 className={styles.h4}>
                    Producto: <span>SX Vintage ST 57 Vintage</span>
                  </h4>
                  <p className={styles.TituloProducto}>
                    Precio: <span> 250 US$ </span>
                  </p>
                  <p className={styles.TituloProducto}>
                    Codigo: <span> Code-04</span>
                  </p>
                </section>
              </section>
              <section
             
                className={`producto ${styles.producto}`}
                onClick={agregarElemento}
                data-nombre='Bateria'
                data-precio='473 US$'
                data-codigo='Code-05'
              >
                <section className={`${styles.producto} ${styles.gridCuadradoProducto}`}>
                  <Image
                    className={styles.imgProducto}
                    src='/IMG/Productos-Img/Bateria.jpg'
                    width={200}
                    height={200}
                    alt='Bateria.jpg'
                  />
                  <h4 className={styles.h4}>
                    Producto: <span> Bateria</span>
                  </h4>
                  <p className={styles.TituloProducto}>
                    Precio: <span> 473 US$</span>
                  </p>
                  <p className={styles.TituloProducto}>
                    Codigo: <span>Code-05</span>
                  </p>
                </section>
              </section>
              <section
             
                className={`producto ${styles.producto}`}
                onClick={agregarElemento}
                data-nombre='Piano'
                data-precio='760 US$'
                data-codigo='Code-06'
              >
                <section className={`${styles.producto} ${styles.gridCuadradoProducto}`}>
                  <Image
                    className={styles.imgProducto}
                    src='/IMG/Productos-Img/Piano.jpg'
                    width={200}
                    height={200}
                    alt='Piano.jpg'
                  />
                  <h4 className={styles.h4}>
                    Producto: <span>Piano</span>
                  </h4>
                  <p className={styles.TituloProducto}>
                    Precio: <span> 760 US$</span>
                  </p>
                  <p className={styles.TituloProducto}>
                    Codigo: <span>Code-06</span>
                  </p>
                </section>
              </section>
              <section
             
                className={`producto ${styles.producto}`}
                onClick={agregarElemento}
                data-nombre='Microfono'
                data-precio='100 US$'
                data-codigo='Code-07'
              >
                <section className={`${styles.producto} ${styles.gridCuadradoProducto}`}>
                  <Image
                    className={styles.imgProducto}
                    src='/IMG/Productos-Img/Microfono.jpg'
                    width={200}
                    height={200}
                    alt='Microfono.jpg'
                  />
                  <h4 className={styles.h4}>
                    Producto: <span>Microfono</span>
                  </h4>
                  <p className={styles.TituloProducto}>
                    Precio: <span> 100 US$</span>
                  </p>
                  <p className={styles.TituloProducto}>
                    Codigo: <span>Code-07</span>
                  </p>
                </section>
              </section>
              <section
             
                className={`producto ${styles.producto}`}
                onClick={agregarElemento}
                data-nombre='Trompeta'
                data-precio='820 US$'
                data-codigo='Code-08'
              >
                <section className={`${styles.producto} ${styles.gridCuadradoProducto}`}>
                  <Image
                    className={styles.imgProducto}
                    src='/IMG/Productos-Img/Trompeta.jpg'
                    width={200}
                    height={200}
                    alt='Trompeta.jpg'
                  />
                  <h4 className={styles.h4}>
                    Producto: <span>Trompeta</span>
                  </h4>
                  <p className={styles.TituloProducto}>
                    Precio: <span> 820 US$</span>
                  </p>
                  <p className={styles.TituloProducto}>
                    Codigo: <span>Code-08</span>
                  </p>
                </section>
              </section>
            </article>
          </article>
          <article className={styles.tablaContenedor}>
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
                {elementos.map((elemento, index) => (
                  <tr key={index}>
                    <td className={styles.td}>{elemento.codigo}</td>
                    <td className={styles.td}>{elemento.nombre}</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button
                        className={styles.decremento}
                        onClick={() => decrementarCantidad(index)}
                      >
                        -
                      </button>
                      <p className={styles.textoCantidad}>
                        {elemento.cantidad}
                      </p>
                      <button
                        className={styles.incremento}
                        onClick={() => incrementarCantidad(index)}
                      >
                        +
                      </button>
                    </td>
                    <td className={styles.td}>{elemento.precio}</td>
                    <td className={styles.celdaEspecial}>
                      <Image
                        alt='xd'
                        className={styles.imgQuitar}
                        width={20}
                        height={34}
                        src='/IMG/SVG/x-square.svg'
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <form method='POST' onSubmit={onSubmit} htmlFor='facturar'>
              <section className={styles.containerOpacidad}>
                <h1 className={styles.tituloMetodoPago}>Metodo de Pago</h1>
                <section className={styles.contenedorMetodoPago}>
                  <input
                    {...register('metodo', {
                      required: {
                        value: true,
                      },
                    })}
                    onChange={handleChangeCheckBoxMetodo}
                    id='checkboxUno'
                    className={styles.input}
                    type='checkbox'
                    value='Tarjeta'
                  />
                  <label htmlFor='checkboxUno' className={styles.label}>
                    Tarjeta
                  </label>

                  <input
                    {...register('metodo', {
                      required: {
                        value: true,
                      },
                    })}
                    onChange={handleChangeCheckBoxMetodo}
                    id='checkboxDos'
                    className={styles.input}
                    type='checkbox'
                    value='Pagomovil'
                  />
                  <label htmlFor='checkboxDos' className={styles.label}>
                    Pagomovil
                  </label>
                  <input
                    {...register('metodo', {
                      required: {
                        value: true,
                      },
                    })}
                    onChange={handleChangeCheckBoxMetodo}
                    id='checkboxTres'
                    className={styles.input}
                    type='checkbox'
                    value='Divisa'
                  />
                  <label htmlFor='checkboxTres' className={styles.label}>
                    Divisa
                  </label>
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
                <span className={styles.spanTexto}>
                  Por Favor, Procure No Tener Ambas Opciones Marcadas.
                </span>
                <section className={styles.contenedorPago}>
                  <input
                    {...register('pagoUno', {
                      required: {
                        value: true,
                      },
                    })}
                    onChange={handleChangeCheckBoxPago}
                    id='checkboxSi'
                    className={styles.input}
                    type='checkbox'
                    value='Si'
                  />
                  <label htmlFor='checkboxSi' className={styles.labelPago}>
                    Si
                  </label>

                  <input
                    {...register('pagoDos', {
                      required: false,
                    })}
                    onClick={cancelarFactura}
                    id='checkboxNo'
                    className={styles.input}
                    type='checkbox'
                    value='No'
                  />
                  <label htmlFor='checkboxNo' className={styles.labelPago}>
                    No
                  </label>
                </section>
                {watch('pagoDos') === 'No' && (
                  <p className={styles.errorInput}>
                    El Cliente No Ha Cancelado Su Compra.
                  </p>
                )}
              </section>
              <button
                name='facturar'
                className={styles.botonFactura}
                style={{ width: '14rem' }}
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