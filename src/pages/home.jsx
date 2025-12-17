import React from 'react';
import { Link } from 'react-router-dom';
import './home.css';

const Home = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <h2>HOME</h2>
      </header>

      <div className="menu-container">
        <div className="menu-group">
          <Link to="/vendedores" className="menu-button primary-button">
            Cadastro de Vendedores
          </Link>

          <Link to="/produtos" className="menu-button primary-button">
            Cadastro de Produtos
          </Link>

          <Link to="/registro-vendas" className="menu-button primary-button">
            Registro de Vendas
          </Link>

          <Link to="/relatorios" className="menu-button primary-button">
            Relatório
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;