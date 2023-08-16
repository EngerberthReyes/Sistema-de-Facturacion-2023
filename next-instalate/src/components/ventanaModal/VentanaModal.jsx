import stylesModal from "../../app/facturar/styles-facturar.module.css";

const VentanaModal = ( { estadoModal, modificadorEstadoModal } ) => {

	return (

<>
{ estadoModal && 


<section className={stylesModal.contenedorModal}>
	<section className={stylesModal.contenedorInternoModal}>
  <section className={stylesModal.modalCabezera}>
  <h1 className={stylesModal.tituloModal}>HOLA XD</h1>
 
  </section>
<button type="button" className={stylesModal.botonCierre} onClick={() => modificadorEstadoModal(false)}>X</button>
{/* hover boton: background: "#f2f2f2" 
svg width 100%; height: 100%*/}

<input type="text"/>
  </section>
</section>

}

</>




		);



};

export default VentanaModal;