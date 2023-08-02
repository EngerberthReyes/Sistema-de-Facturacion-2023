import Image from 'next/image';
import Head from 'next/head';
import './styles-facturar.css';

export default function Facturar() {
  return (
    <>
    <Head>
          <title>Facturación - Sistema de Facturación</title>
    <link rel='favicon' href='../favicon.ico' type='image/ico' />
    </Head>
    <body>
      <header>
        <nav class='navegacion'>
          <section class='navegacion-contenedor'>
            <h1 class='navegacion-titulo'>Facturación. &copy;</h1>
            <a href='#menu' class='navegacion-menu'>
              <Image
                    width={20}
                    height={20}
                    alt='menu.svg'
                    src='/IMG/SVG/menu.svg'
                    class='nav-icon'
                  />
            </a>
            <a href='#' class='navegacion-menu navegacion-menu-segundo'>
              <Image
                    width={20}
                    height={20}
                    alt='close.svg'
                    src='/IMG/SVG/close.svg'
                    class='navegacion-icono'
                  />
            </a>
            <ul class='dropdown' id='menu'>
              <li class='dropdown-lista'>
                <a href='./listadecodigos.html' class='dropdown-link'>
                  <Image
                    width={20}
                    height={20}
                    alt='projects.svg'
                    src='/IMG/SVG/projects.svg'
                    class='dropdown-icon'
                  />
                  <span class='dropdown-span'>Lista Completa de Codigos</span>
                </a>
              </li>
              <li class='dropdown-lista'>
                <a href='./clienteregistrado.html' class='dropdown-link'>
                  <Image
                    width={20}
                    height={20}
                    alt='exit.png'
                    src='/IMG/SVG/exit.png'
                    class='dropdown-icon'
                  />
                  <span class='dropdown-span'>Cerrar Sesion</span>
                </a>
              </li>
            </ul>
          </section>
        </nav>
      </header>
      <section class='contenedor-posterior-datos'>
        <h2 class='titulo-posterior'>Usuario:</h2>
        <h2 class='titulo-posterior'>Cliente:</h2>
        <h2 class='titulo-posterior'>C.I - Cliente:</h2>
      </section>
      <section class='contenedor-posterior-fecha'>
        <h2 class='titulo-posterior'>Establecimiento: Porfiados &reg;</h2>
        <h2 class='titulo-posterior' id='fecha'></h2>
      </section>
      <section class='contenedor-principal'>
        <article class='producto-contenedor'>
          <input
            id='buscador'
            type='text'
            class='contenedor-posterior-input'
            placeholder='Buscar Productos y/o Codigo del Producto...'
          />
          <article class='marco-producto'>
            <a class='link-producto producto' href='./registrodeproducto.html'>
              <section class='grid-cuadrado-producto-agregar'>
                <Image
                  class='img-producto'
                  src='/IMG/Banner/Patron.png'
                  width={200}
                  height={200}
                  alt='Agregar Producto.png'
                />
                <p>Agregar Producto</p>
              </section>
            </a>
            <a class='link-producto producto' href='./registrodeproducto.html'>
              <section class='grid-cuadrado-producto'>
                <Image
                  class='img-producto'
                  src='/IMG/Productos-Img/Muerte.jpg'
                  width={200}
                  height={200}
                  alt='Muerte.jpg'
                />
                <h4>Producto: Muerte</h4>
                <h4>[Album Musical]</h4>
                <p>Disco CD [Original]</p>
                <p>Precio: 1$</p>
                <p>Codigo: Code-01</p>
              </section>
            </a>
            <a class='link-producto producto' href='./registrodeproducto.html'>
              <section class='grid-cuadrado-producto'>
                <Image
                  class='img-producto'
                  src='/IMG/Productos-Img/Vida.jpg'
                  width={200}
                  height={200}
                  alt='Vida.jpg'
                />
                <h4>Producto: Vida</h4>
                <h4>[Album Musica]</h4>
                <p>Disco CD [Original]</p>
                <p>Precio: 1$</p>
                <p>Codigo: Code-02</p>
              </section>
            </a>
            <a
              class='link-producto producto'
              href='Descripciones/Porfiado.html'
            >
              <section class='grid-cuadrado-producto'>
                <Image
                  class='img-producto'
                  src='/IMG/Productos-Img/Porfiado.jpg'
                  width={200}
                  height={200}
                  alt='Porfiado.jpg'
                />
                <h4>Producto: Porfiado</h4>
                <h4>[Album Musical]</h4>
                <p>Disco Vinilo [Original]</p>
                <p>Precio: 40$</p>
                <p>Codigo: Code-03</p>
              </section>
            </a>
            <a class='link-producto producto' href='./registrodeproducto.html'>
              <section class='grid-cuadrado-producto'>
                <Image
                  class='img-producto'
                  src='/IMG/Productos-Img/SX Vintage ST 57 Vintage.png'
                  width={200}
                  height={200}
                  alt='SX Vintage ST 57 Vintage.png'
                />
                <h4>Producto:</h4>
                <h4>SX Vintage ST 57</h4>
                <h4>Vintage</h4>
                <p>Precio: 250$</p>
                <p>Codigo: Code-04</p>
              </section>
            </a>
            <a
              class='link-producto producto'
              href='./Descripciones/Bateria.html'
            >
              <section class='grid-cuadrado-producto'>
                <Image
                  class='img-producto'
                  src='/IMG/Productos-Img/Bateria.jpg'
                  width={200}
                  height={200}
                  alt='Bateria.jpg'
                />
                <h4>Producto: Bateria</h4>
                <p>Precio: 473$</p>
                <p>Codigo: Code-05</p>
              </section>
            </a>
            <a class='link-producto producto' href='./Descripciones/Piano.html'>
              <section class='grid-cuadrado-producto'>
                <Image
                  class='img-producto'
                  src='/IMG/Productos-Img/Piano.jpg'
                  width={200}
                  height={200}
                  alt='Piano.jpg'
                />
                <h4>Producto:</h4>
                <h4>Piano</h4>
                <p>Precio: 760$</p>
                <p>Codigo: Code-06</p>
              </section>
            </a>
            <a
              class='link-producto producto'
              href='Descripciones/Microfono.html'
            >
              <section class='grid-cuadrado-producto'>
                <Image
                  class='img-producto'
                  src='/IMG/Productos-Img/Microfono.jpg'
                  width={200}
                  height={200}
                  alt='Microfono.jpg'
                />
                <h4>Producto:</h4>
                <h4>Microfono</h4>
                <p>Precio: 100$</p>
                <p>Codigo: Code-07</p>
              </section>
            </a>
            <a
              class='link-producto producto'
              href='./Descripciones/Trompeta.html'
            >
              <section class='grid-cuadrado-producto'>
                <Image
                  class='img-producto'
                  src='/IMG/Productos-Img/Trompeta.jpg'
                  width={200}
                  height={200}
                  alt='Trompeta.jpg'
                />
                <h4>Producto: Trompeta</h4>
                <p>Precio: 820$</p>
                <p>Codigo: Code-08</p>
              </section>
            </a>
          </article>
        </article>
        <article class='tabla-contenedor'>
          <form method='POST' for='facturar'>
            <table>
              <thead>
                <tr>
                  <th>Codigo</th>
                  <th>Nombre del Producto</th>
                  <th class='cantidad'>Cantidad</th>
                  <th>Precio</th>
                  <th>Eliminar</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>Agregado</td>
                  <td class='cantidad'>
                    <button class='decremento'>-</button>
                    <p class='texto-cantidad'>0</p>
                    <button class='incremento'>+</button>
                  </td>
                  <td>1.000$</td>
                  <td class='celda-especial'>
                    <img
                      class='img-quitar'
                      src='/IMG/SVG/x-square.svg'
                    />
                  </td>
                </tr>
                <tr>
                  <td>IVA</td>
                  <td class='celda-sinbordes'></td>
                  <td class='celda-sinbordes'></td>
                  <td class='celda-sinbordes-total'>16%</td>
                </tr>
                <tr>
                  <td>Total</td>
                  <td class='celda-sinbordes'></td>
                  <td class='celda-sinbordes'></td>
                  <td class='celda-sinbordes-total'>Total</td>
                </tr>
              </tbody>
            </table>
            <section class='container-opacidad'>
              <h1 class='titulo-metodo-pago'>Metodo de Pago</h1>
              <section class='contenedor-metodo-pago'>
                <label>
                  <input type='checkbox' id='cbox1' value='tarjeta-debito' />
                  Este es mi primer checkbox
                </label>
                <label>
                  <input type='checkbox' id='cbox1' value='tarjeta-debito' />
                  Este es mi primer checkbox
                </label>
                <label>
                  <input type='checkbox' id='cbox1' value='tarjeta-debito' />
                  Este es mi primer checkbox
                </label>
              </section>
            </section>
            <section class='container-opacidad'>
              <h1 class='titulo-pago'>¿El Cliente Realizo el Pago?</h1>
              <section class='contenedor-pago'>
                <label class='label-pago'>
                  <input type='checkbox' id='cbox1' value='tarjeta-debito' />
                  Si
                </label>
                <label class='label-pago'>
                  <input type='checkbox' id='cbox1' value='tarjeta-debito' />
                  No
                </label>
              </section>
            </section>
            <button name='facturar' class='boton-factura'>
              Facturar
            </button>
          </form>
        </article>
      </section>
      <script type='text/javascript' src='Assets/JS/buscador.mjs'></script>
      <script type='text/javascript' src='Assets/JS/fecha.mjs'></script>
    </body>
    </>
  );
}
