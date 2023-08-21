const FormularioEdicionProducto = ({ producto, guardarCambios }) => {
  const [nuevoNombre, setNuevoNombre] = useState(producto.nombre);
  const [nuevoPrecio, setNuevoPrecio] = useState(producto.precio);

  const handleSubmit = (event) => {
    event.preventDefault();
    guardarCambios(nuevoNombre, nuevoPrecio);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={nuevoNombre}
        onChange={(event) => setNuevoNombre(event.target.value)}
      />
      <input
        type="number"
        value={nuevoPrecio}
        onChange={(event) => setNuevoPrecio(Number(event.target.value))}
      />
      <button type="submit">Guardar cambios</button>
    </form>
  );
};

export default FormularioEdicionProducto;