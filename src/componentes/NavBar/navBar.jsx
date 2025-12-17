import { useState } from "react";
import { Link } from "react-router-dom";
import "./navBar.css";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Botão Sanduíche */}
      <button className="navbar-button" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {/* Sidebar */}
      <div className={`sidebar ${open ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setOpen(false)}>
          ✖
        </button>

        <nav>
          <ul>
            <li>
              <Link to="/" onClick={() => setOpen(false)}>🏠 Menu Inicial</Link>
            </li>

            <li>
              <Link to="/vendedores" onClick={() => setOpen(false)}>
                👤 Lista de Vendedores
              </Link>
            </li>

            <li>
              <Link to="/produtos/lista" onClick={() => setOpen(false)}>
                📦 Lista de Produtos
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}