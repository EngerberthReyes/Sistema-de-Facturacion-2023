import styles from '../../app/facturar/styles-facturar.module.css';
import Image from 'next/image';

const ElementosTabla = ( { svg, elementos, incrementarCantidad, decrementarCantidad, quitarProducto } ) => {

  return (
            <>
      {

                elementos.map((elemento, index) => (
                  <tr key={index}>
                    <td className={styles.td}>{elemento.codigo}</td>
                    <td className={styles.td}>{elemento.nombre}</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button
                      type="button"
                        className={styles.decremento}
                        onClick={() => decrementarCantidad(index)}
                      >
                        -
                      </button>
                      <p className={styles.textoCantidad}>
                        {elemento.cantidad}
                      </p>
                      <button
                      type="button"
                        className={styles.incremento}
                        onClick={() => incrementarCantidad(index)}
                      >
                        +
                      </button>
                    </td>
                    <td className={styles.td}>{elemento.precio}</td>
                    <td className={styles.celdaEspecial} onClick={() => quitarProducto(index)}>
                      <Image
                        alt='x-square.svg'
                        className={styles.imgQuitar}
                        width={20}
                        height={34}
                        src={svg}
                      />
                    </td>
                  </tr>
                ))

      }

      {elementos.length > 0 && (
        <>
          <tr>
            <td className={styles.td}>IVA</td>
            <td className={styles.celdasSinBordes}></td>
            <td className={styles.celdasSinBordes}></td>
            <td className={styles.celdasSinBordesTotal}>16%</td>
            <td style={{ borderTop: "none" }}></td>
          </tr>
          <tr>
            <td className={styles.td} style={{ padding: "14px 0" }}>Total</td>
            <td className={styles.celdasSinBordes} style={{ borderTop: "2px solid #000000" }}></td>
            <td className={styles.celdasSinBordes} style={{ borderTop: "2px solid #000000" }}></td>
            <td className={styles.celdasSinBordesTotal} style={{ borderTop: "2px solid #000000" }}>Total</td>
            <td style={{ borderTop: "2px solid #000000" }}></td>
          </tr>
        </>
      )}
    </>

  );
};

export default ElementosTabla;