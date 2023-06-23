class Tarjeta {

    constructor(entidad) {

        this._entidad = entidad;

    }

pagar(clave) {

    if (!clave) {

        return `<h2 id="clave-invalida">Clave Inválida</h2>
                <h3 id="clave-invalida_resp">Por Favor, Ingrese una Clave.</h3>`;
    
    } else {

        return `<h2 id="tarjeta-nombre">Tarjeta Identificada Como: ${this._entidad}</h2>
                <h3 id="clave-aceptada">Clave Aceptada</h3>`;
    
        }

    }

resetearFormulario() {

        document.getElementById('formulario').reset();

    }

}

document.getElementById('formulario').addEventListener('submit', function (evento) {

    evento.preventDefault();

    const nombreTarjeta = document.getElementById('nombre-tarjeta').value;

    const clave = document.getElementById('clave').value;
    
    const tarjetaUno = new Tarjeta(nombreTarjeta);

    const informacionTarjeta = document.getElementById('resultadoTarjeta');
    
    const infoTarjetaHtml = document.createElement('section');
    
    infoTarjetaHtml.innerHTML = tarjetaUno.pagar(clave);
    
    informacionTarjeta.appendChild(infoTarjetaHtml);

    tarjetaUno.resetearFormulario();

});

class XD extends Tarjeta {

    constructor(entidad) {

    super(entidad)

}


}

const XDUNO = new XD('xd');

document.write(XDUNO._entidad)

XDUNO.pagar('XD');