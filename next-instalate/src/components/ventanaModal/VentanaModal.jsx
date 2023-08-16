import stylesModal from "../../app/facturar/styles-facturar.module.css";
import styleInputs from "../../app/cliente-registrado/styles-clienteregistrado.module.css";

const VentanaModal = ( { estadoModal, modificadorEstadoModal } ) => {

	return (

<>
{ estadoModal && 

<section className={stylesModal.contenedorModal}>
	<section className={stylesModal.contenedorInternoModal}>
  <section className={stylesModal.modalCabezera}>
  <h1 className={stylesModal.tituloModal}>Registro de Producto</h1>
 
  </section>
<button type="button" className={stylesModal.botonCierre} onClick={() => modificadorEstadoModal(false)}>X</button>
{/* hover boton: background: "#f2f2f2" 
svg width 100%; height: 100%*/}
<section style={{ display: "flex", flexDirection: "column" }}>
<label className={styleInputs.label} style={{ margin: '5px 0 0 0',
width: '14rem' }} htmlFor="Nombre">Nombre de Producto</label>
<input className={styleInputs.input} placeholder="Nombre del Nuevo Producto" id="Nombre" htmlFor="nombre" type="text"/>
</section>
  </section>
</section>
}

</>




		);



};

export default VentanaModal;