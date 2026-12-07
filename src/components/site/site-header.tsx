import { useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";

const links = [
  ["Início", "#inicio"], ["Nossa história", "#sobre"], ["Cardápio", "#cardapio"],
  ["Avaliações", "#avaliacoes"], ["Contato", "#contato"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#inicio" aria-label="TiBurger - início">
          <span className="brand-mark">T<span>i</span></span>
          <span className="brand-name">TIBURGER<small>BURGER HOUSE</small></span>
        </a>
        <nav className={`desktop-nav ${open ? "nav-open" : ""}`} aria-label="Navegação principal">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-order" href="#contato" onClick={() => setOpen(false)}>Peça agora <span>↗</span></a>
        </nav>
        <button className="mobile-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
    </header>
  );
}
