import { useState } from "react";
import { Link } from "react-router-dom";
import "./navBar.css";

export default function NavBarVendedores() {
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
              <Link to="/vendedores/lista" onClick={() => setOpen(false)}>
                Lista de Vendedores
              </Link>
            </li>

            <li>
              <Link to="/cadastro-vendedores" onClick={() => setOpen(false)}>
                Cadastrar Vendedor
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}