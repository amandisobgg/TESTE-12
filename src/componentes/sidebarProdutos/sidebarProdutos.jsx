// src/componentes/sidebarProdutos/sidebarProdutos.jsx
import "./sidebarProdutos.css";

export default function SidebarProdutos({ open, close }) {
  return (
    <div className={`sidebar-container ${open ? "open" : ""}`}>
      <button className="close-btn" onClick={close}>X</button>

      <ul className="sidebar-menu">
        <li>
          <a href="/produtos/lista">📦 Lista de Produtos</a>
        </li>
        <li>
          <a href="/">🏠 Voltar ao Menu</a>
        </li>
      </ul>
    </div>
  );
}