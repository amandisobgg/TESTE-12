import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from "./pages/home";
import VendedorPage from "./pages/vendedorPage";
import ProdutoPage from "./pages/produtoPage";
import ListaProdutosPage from "./pages/listaProdutosPage";
import ListaVendedoresPage from "./pages/listaVendedores";
import VisualizaVendedor from "./pages/visualizaVendedor";
import EditarVendedor from "./pages/editarVendedor";
import VisualizaProduto from "./pages/visualizaProduto";
import EditarProduto from "./pages/editarProduto";
import RegistroVendasPage from "./pages/registroVendasPage";
import ListaVendasPage from "./pages/listaVendasPage";

import './App.css'; 

function App() {
    return (
        <Router>
            <div className="app-container">
                <header className="app-header">
                    <h1 className="header-title">AMESYS TECH | Sistema de Vendas</h1>
                </header>

                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/vendedores" element={<VendedorPage />} />
                    <Route path="/cadastro-vendedores" element={<VendedorPage />} />
                    <Route path="/vendedores/lista" element={<ListaVendedoresPage />} />
                    <Route path="/vendedores/ver/:id" element={<VisualizaVendedor />} />
                    <Route path="/vendedores/editar/:id" element={<EditarVendedor />} />

                    <Route path="/produtos" element={<ProdutoPage />} />
                    <Route path="/produtos/lista" element={<ListaProdutosPage />} />
                    <Route path="/produtos/ver/:id" element={<VisualizaProduto />} />
                    <Route path="/produtos/editar/:id" element={<EditarProduto />} />

                    <Route path="/registro-vendas" element={<RegistroVendasPage />} />
                    <Route path="/lista-vendas" element={<ListaVendasPage />} />
                </Routes>
                
                <footer className="app-footer">
                    <p>Persistência de Dados via localStorage (Simulado)</p>
                </footer>
            </div>
        </Router>
    );
}

export default App;