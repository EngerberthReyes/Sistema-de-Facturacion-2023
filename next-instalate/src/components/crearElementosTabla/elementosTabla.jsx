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
    </>
  );
};

export default ElementosTabla;