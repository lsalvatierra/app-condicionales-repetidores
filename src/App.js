import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import CondicionalEjemplo from './components/CondicionalEjemplo';
import { Button } from 'bootstrap';
import ListaProductos from './components/ListaProductos';
import ListaTareas from './components/ListaTareas';

function App() {
  return (
    <div className="App">
      <CondicionalEjemplo></CondicionalEjemplo>
      <button className='btn btn-success'>Aceptar</button>
      <ListaProductos></ListaProductos>
      <hr />
      <ListaTareas></ListaTareas>
    </div>

  );
}

export default App;
