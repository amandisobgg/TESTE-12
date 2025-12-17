import "./navbarButton.css";

export default function NavbarButton({ onClick }) {
  return (
    <button className="navbar-button" onClick={onClick}>
      ☰
    </button>
  );
}