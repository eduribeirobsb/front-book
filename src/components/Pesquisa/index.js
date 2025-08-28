import "./style.css";
import { useEffect, useState } from "react";
import { getLivros } from "../../services/livro";

function Pesquisa() {
  const [livroPesquisado, setLivroPesquisado] = useState([]);
  const [livros, setLivros] = useState([]);

  useEffect(() => {
   fetchLivros();
  }, []);

  async function fetchLivros() {
    const livrosAPI = await getLivros()
    setLivros(livrosAPI);
  }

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
