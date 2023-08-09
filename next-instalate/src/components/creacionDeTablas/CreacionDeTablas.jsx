export default function TablasElementos( { contador, setActualizarContador, elemento, setCrearElemento } ) {

  const crearUnNuevoElemento = () => {

    const elementoNuevo =          ( <tr className={styles.tr}>
                    <td className={styles.td}>xd</td>
                    <td className={styles.td}>Agregado</td>
                    <td className={`${styles.td} ${styles.cantidad}`}>
                      <button className={styles.decremento} onClick={setActualizarContador(contador > 0 ? contador - 1 : 0)}>-</button>
                      <p className={`${styles.p} ${styles.textoCantidad}`}>{contador}</p>
                      <button className={styles.incremento} onClick={setActualizarContador(contador + 1)}>+</button>
                    </td>
                    <td className={styles.td}>xd</td>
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
)
                  setCrearElemento([...elemento, elementoNuevo]);

        


  }

  return (
<>

  <tbody>
 	<p>{elemento}</p>
  <tbody>
</>
  	)



}

  const agregarElemento = () => {
    const elementoNuevo = (
      <tr className={styles.tr}>
        <td className={styles.td}>xd</td>
        <td className={styles.td}>Agregado</td>
        <td className={`${styles.td} ${styles.cantidad}`}>
          <button className={styles.decremento} onClick={() => setContador(contador > 0 ? contador - 1 : 0)}>-</button>
          <p className={`${styles.p} ${styles.textoCantidad}`}>{elemento.cantidad}</p>
          <button className={styles.incremento} onClick={() => setContador(contador + 1)}>+</button>
        </td>
        <td className={styles.td}>xd</td>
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
    );