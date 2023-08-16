import styles from "../../app/facturar/styles-facturar.module.css";

const CrearProducto = ( { estadoModal, modificadorEstadoModal } ) => {

  return (

<>
              <section
             
                className={`producto ${styles.producto}`}
                onClick={agregarElemento}
                data-nombre='Muerte'
                data-precio='1'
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

</>




    );



};

export default CrearProducto;