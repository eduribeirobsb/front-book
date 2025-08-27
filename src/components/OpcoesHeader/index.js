import './style.css'

const textoOpcao = ['Categórias', 'Favoritos', 'Minha estante'];  

function OpcoesHeader() {
    return (
        <ul className="opcoes">
                     {textoOpcao.map((texto) => (
                         <li className='opcao'><p>{texto}</p></li>
                      ))}
        </ul>
    )
}

export default OpcoesHeader