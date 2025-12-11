function ListaProductos(){
    const productos = ['Manzana', 'Durazno', 'Pera', 
        'Naranja', 'Platano']
    return (
        <ul>
            {productos.map((prod, i) => (
                <li>{i}.- {prod}</li>
            ))}
        </ul>
    )

}

export default ListaProductos