import head from "next/head";
import styles from "./styles-factura.module.css";

export default function Factura() {
  return (
    <>
      <head>
        <title>Factura</title>
        <link rel="shorcut icon" href="./icon2.png" />
      </head>
      <body className={styles.body}>
        <section className={styles.contenedorPrincipal}>
          <h1 className={`${styles.tituloH1} ${styles.h1}`}>Factura.</h1>
          <section className={styles.titulosContenedor}>
            <h1 className={`${styles.titulo} ${styles.h1}`}>Cliente:</h1>
            <h1 className={`${styles.titulo} ${styles.h1}`}>Cédula:</h1>
            <h1 className={`${styles.titulo} ${styles.h1}`}>
              Establecimiento: Porfiados &reg;
            </h1>
          </section>
          <article className={styles.tablaContenedor}>
            <table className={styles.table}>
              <thead>
                <tr className={styles.tr}>
                  <th className={styles.th}>Codigo de Producto</th>
                  <th className={styles.th}>Nombre del Producto</th>
                  <th className={styles.th}>Fecha Registrada</th>
                  <th className={styles.th}>Precio</th>
                </tr>
              </thead>
              <tbody>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>1</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>Agregado</td>
                  <td className={styles.td}>1.000$</td>
                </tr>
                <tr className={styles.tr}>
                  <td className={styles.td}>Total</td>
                  <td className={styles.celdaSinbordes}></td>
                  <td className={styles.celdaSinbordes}></td>
                  <td className={styles.celdaSinbordesTotal}>Precio Total</td>
                </tr>
              </tbody>
            </table>
          </article>
          <section className={styles.contenedorFlex}>
            <h1 className={`${styles.tituloFactura} ${styles.h1}`}>
              Facturado Por:
            </h1>
            <button className={styles.botonFactura}>Imprimir</button>
          </section>
        </section>
      </body>
    </>
  );
}