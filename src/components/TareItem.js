export default function TareaItem({titulo, completada}){
    return (
        <li style={{textDecoration: completada ? 'line-through' : 'none'}}>
            <span>{titulo}</span>
            {completada && <span style={{color: 'green'}}>
                Bien Hecho</span>}
            {!completada && <span style={{color: 'red'}}>
                Falta</span>}    
        </li>
    )
}