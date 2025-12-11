const { useState } = require("react");

function CondicionalEjemplo(){

    const [logueado, setLogueado] = useState(false)
    let mensaje;
    if(logueado){
        mensaje = <h2>Bienvenido</h2>
    }else{
        mensaje = <h2>Por favor, inicia sesión.</h2>
    }
    return (
        <div>
            <h1>Condicionales en React</h1>
            {mensaje}
            {logueado ? <p>Ya estás dentro</p>: 
            <p>No tienes acceso</p>}
            <button onClick={() => {
                setLogueado(!logueado)
            }}>{logueado ? "Cerrar Sesión"  : "Iniciar sesion"}
            </button>
        </div>
    )
}
export default CondicionalEjemplo