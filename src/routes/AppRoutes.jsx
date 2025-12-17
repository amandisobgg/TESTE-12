// src/routes/AppRoutes.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/home.jsx";
import VendedorPage from "../pages/vendedorPage.jsx";
import ListaVendedores from "../pages/listaVendedores.jsx";
import VisualizaVendedor from "../pages/visualizaVendedor.jsx";
import EditarVendedor from "../pages/editarVendedor.jsx";
import ProdutoPage from "../componentes/produtos/produtoPage.jsx";
import ListaProdutosPage from "../pages/listaProdutosPage.jsx";
import RegistroVendasPage from "../pages/registroVendasPage.jsx"; // nova rota
import ListaVendasPage from "../pages/listaVendasPage.jsx"; // nova rota

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Vendedores */}
        <Route path="/vendedores" element={<VendedorPage />} />
        <Route path="/vendedores/lista" element={<ListaVendedores />} />
        <Route path="/vendedores/ver/:id" element={<VisualizaVendedor />} />
        <Route path="/vendedores/editar/:id" element={<EditarVendedor />} />

        {/* Produtos */}
        <Route path="/produtos" element={<ProdutoPage />} />
        <Route path="/produtos/lista" element={<ListaProdutosPage />} />

        {/* Vendas */}
        <Route path="/registro-vendas" element={<RegistroVendasPage />} />
        <Route path="/lista-vendas" element={<ListaVendasPage />} />
      </Routes>
    </BrowserRouter>
  );
}