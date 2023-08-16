import stylesModal from '../../app/facturar/styles-facturar.module.css';
import styleInputs from '../../app/cliente-registrado/styles-clienteregistrado.module.css';

const VentanaModal = ( { estadoModal, modificadorEstadoModal, aceptarProducto } ) => {

	return (

<>
{ estadoModal && 
<form method="POST">
<section className={stylesModal.contenedorModal}>
	<section className={stylesModal.contenedorInternoModal} style={{ boxShadow: "0.5rem 0.5rem 1rem #000000, -0.5em -0.5rem 1rem #000" }}>
  <section className={stylesModal.modalCabezera}>
  <h1 className={stylesModal.tituloModal}>Registro de Producto</h1>
 
  </section>
<button type='button' className={stylesModal.botonCierre} onClick={() => modificadorEstadoModal(false)}>X</button>
{/* hover boton: background: '#f2f2f2' 
svg width 100%; height: 100%*/}
<section style={{ display: 'flex', flexDirection: 'column' }}>
<label className={styleInputs.label} style={{ 
width: '14rem' }} htmlFor='Nombre'>Nombre de Producto</label>
<input className={styleInputs.input} placeholder='Nombre del Nuevo Producto' id='Nombre' htmlFor='nombre' type='text'/>
<label className={styleInputs.label} style={{
width: '14rem' }} htmlFor='Precio'>Precio del Producto</label>
<section style={{ display: 'flex', columnGap: '1rem' }}>
<input className={styleInputs.input} placeholder='Precio del Nuevo Producto' id='Precio' htmlFor='precio' type='number'/>
<input className={styleInputs.input} value='US$' style={{ height: '3rem',
width: '5rem',
margin: '1.2rem 0 0 0',
pointerEvents: 'none', textAlign: 'center' }} readOnly />
</section>
<section style={{ display: 'flex', justifyContent: 'center' }}>
<button className={stylesModal.botonFactura} style={{ width: '27rem'}} onClick={aceptarProducto}>Agregar Nuevo Producto</button>
 </section> 
 </section>
</section>
</section>
</form>
}

</>




		);



};

export default VentanaModal;