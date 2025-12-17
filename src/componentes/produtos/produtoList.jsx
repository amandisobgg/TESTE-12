import React from "react";              // Importa o React para criar componentes
import "./produtoList.css";             // Importa o arquivo CSS de estilos

// Componente que recebe 4 props:
// produtos → lista de produtos para exibir
// onView → função chamada ao clicar no olho
// onEdit → função chamada ao clicar no lápis
// onRemove → função chamada ao clicar no X
export default function ProdutoList({ produtos, onView, onEdit, onRemove }) {
  return (
    <div className="produto-list-container">   {/* Contêiner da lista */}
      <h3>Produtos Cadastrados</h3>

      {/* Se não houver produtos, mostra mensagem */}
      {produtos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        /* Caso haja produtos, mostra a tabela */
        <table className="produto-table">
          <thead>
            <tr>
              <th>Nome</th>                     {/* Cabeçalho da coluna nome */}
              <th>Categoria</th>                {/* Cabeçalho da coluna categoria */}
              <th>Ações</th>                    {/* Cabeçalho da coluna ações */}
            </tr>
          </thead>

          <tbody>
            {/* Percorre todos os produtos e cria uma linha para cada um */}
            {produtos.map((produto) => (
              <tr key={produto.id}>             {/* Linha única por produto */}
                <td>{produto.nome}</td>         {/* Célula com nome */}
                <td>{produto.categoria}</td>    {/* Célula com categoria */}

                <td className="acao-buttons">   {/* Célula de botões de ação */}
                  
                  {/* Botão para visualizar (olho) */}
                  <button
                    className="btn-ver"
                    onClick={() => onView(produto)}  // Envia o produto para visualizar
                  >
                    👁️
                  </button>

                  {/* Botão para editar (lápis) */}
                  <button
                    className="btn-editar"
                    onClick={() => onEdit(produto)}  // Envia o produto para edição
                  >
                    ✏️
                  </button>

                  {/* Botão para remover (X) */}
                  <button
                    className="btn-excluir"
                    onClick={() => onRemove(produto.id)} // Envia apenas o ID para remover
                  >
                    ❌
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}