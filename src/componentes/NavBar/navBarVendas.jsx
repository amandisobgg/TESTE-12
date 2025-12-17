import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/navBarVendas.css";

export default function NavBarVendas() {
  const navigate = useNavigate();

  return (
    <div className="navbar-vendas">
      <button onClick={() => navigate("/")}>🏠 Home</button>
      <button onClick={() => navigate("/registro-vendas")}>📝 Registro de Vendas</button>
      <button onClick={() => navigate("/lista-vendas")}>📄 Lista de Vendas</button>
    </div>
  );
}