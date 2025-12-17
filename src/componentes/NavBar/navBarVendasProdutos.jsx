import { useState } from "react";
import { Link } from "react-router-dom";
import "./navBar.css";

export default function NavBarVendasProdutos() {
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
              <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            </li>

            <li>
              <Link to="/registro-vendas" onClick={() => setOpen(false)}>
                Registro de Vendas
              </Link>
            </li>

            <li>
              <Link to="/lista-vendas" onClick={() => setOpen(false)}>
                Lista de Vendas
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
