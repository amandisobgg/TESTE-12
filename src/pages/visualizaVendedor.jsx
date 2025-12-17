import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import vendedorController from "../controller/vendedorController";
import NavBarVendedores from "../componentes/NavBar/navBarVendedores";
import "./visualizaVendedor.css";

export default function VisualizaVendedor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vendedor, setVendedor] = useState(null);

  useEffect(() => {
    const v = vendedorController.buscarPorId(id);
    setVendedor(v);
  }, [id]);

  if (!vendedor) return (
    <div className="view-page">
      <NavBarVendedores />
      <p>Vendedor não encontrado.</p>
    </div>
  );

  return (
    <div className="view-page">
      <NavBarVendedores />
      <button onClick={() => navigate(-1)} className="btn-voltar">← Voltar</button>

      <h2>Dados do Vendedor</h2>

      <div className="dados">
        <p><strong>Nome:</strong> {vendedor.nome}</p>
        <p><strong>CPF:</strong> {vendedor.cpf}</p>
        <p><strong>E-mail:</strong> {vendedor.email}</p>
        <p><strong>Telefone:</strong> {vendedor.telefone}</p>
        <p><strong>CEP:</strong> {vendedor.cep}</p>
        <p><strong>Logradouro:</strong> {vendedor.logradouro}</p>
        <p><strong>Bairro:</strong> {vendedor.bairro}</p>
        <p><strong>Cidade/UF:</strong> {vendedor.cidade} / {vendedor.uf}</p>
        <p><strong>Cargo:</strong> {vendedor.cargo}</p>
        <p><strong>Salário:</strong> {vendedor.salario}</p>
        <p><strong>Data admissão:</strong> {vendedor.admissao}</p>
      </div>
    </div>
  );
}