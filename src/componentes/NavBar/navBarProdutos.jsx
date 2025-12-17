import { useState } from "react";
import { Link } from "react-router-dom";
import "./navBar.css";

export default function NavBarProdutos() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="navbar-button" onClick={() => setOpen(!open)}>
        ☰
      </button>

      <div className={`sidebar ${open ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setOpen(false)}>✖</button>

        <nav>
          <ul>
            <li>
              <Link to="/" onClick={() => setOpen(false)}>🏠 Home</Link>
            </li>

            <li>
              <Link to="/produtos/lista" onClick={() => setOpen(false)}>
                📦 Lista de Produtos
              </Link>
            </li>

            <li>
              <Link to="/produtos" onClick={() => setOpen(false)}>
                ➕ Cadastrar Produto
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}