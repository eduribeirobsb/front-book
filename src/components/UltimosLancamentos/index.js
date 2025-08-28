import "./style.css";
import { dadosUltimosLancamentos } from "./dadosUltimosLancamentos";

function UltimosLancamentos() {
  return (
    <div className="ultimos-lancamentos">
      <h2>Últimos Lançamentos</h2>
      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
          </tr>
        </thead>
        <tbody>
          {dadosUltimosLancamentos.map((livro) => (
            <tr key={livro.id}>
              <td>{livro.titulo}</td>
              <td>{livro.autor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UltimosLancamentos;
