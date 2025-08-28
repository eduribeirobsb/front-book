import './style.css'
import { Link } from 'react-router-dom';

const textoOpcao = ['Categorias', 'Favoritos', 'Estante'];  

function OpcoesHeader() {
    return (
        <ul className="opcoes">
                     {textoOpcao.map((texto) => (
                         <Link to={`/${texto.toLowerCase()}`}><li className='opcao'><p>{texto}</p></li></Link>
                      ))}
        </ul>
    )
}

export default OpcoesHeader