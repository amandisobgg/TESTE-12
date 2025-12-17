import React from "react";
import VendedorForm from "../componentes/vendedores/vendedorForm";
import NavBarVendedores from "../componentes/NavBar/navBarVendedores";
import "./vendedorPage.css";

export default function VendedorPage() {
  return (
    <div className="vendedor-page">
      <NavBarVendedores />
      <h2>Cadastro de Vendedores</h2>
      <VendedorForm />
    </div>
  );
}