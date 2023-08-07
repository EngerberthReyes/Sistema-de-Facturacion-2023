import { useState } from 'react';
import stylesFacturar from "../../app/facturar/styles-facturar.module.css";

function DeshabilitarBoton() {
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    // Disable the button after submitting the form
    setIsButtonDisabled(true);
    // Perform other actions
    // ...
  };

  return (
      <button
        name="facturar"
        className={stylesFacturar.botonFactura}
        style={{ width: "14rem" }}
        disabled={isButtonDisabled}
      >
        Facturar
      </button>
  );
}

export default DeshabilitarBoton;