import "./style.css";
import { useState } from "react";
import { livros } from "./dadosPesquisa";

function Pesquisa() {
  const [livroPesquisado, setLivroPesquisado] = useState([]);

  return (
    <div className="pesquisa">
      <input 
        className="input" 
        type="text" 
        placeholder="O que você procura?"
        onBlur={(evento) => {
          const textoDigitado = evento.target.value;
          const resultadoPesquisa = livros.filter(
            (livro) => 
              livro.titulo.includes(textoDigitado) || 
              livro.autor.includes(textoDigitado)
          );
          setLivroPesquisado(resultadoPesquisa);  
        }}
      />
      <button>Pesquisar</button>
      {livroPesquisado.map((livro) => (
        <table>
            <tr>
                <th>Título</th>
                <th>Autor</th>
            </tr>
            <tr><td>{livro.titulo}</td>
            <td>{livro.autor}</td>
            </tr>                         
                
        </table>
         ))}
    </div>
  );
}

export default Pesquisa;
