import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "AI Solutions",
    to: "/ai-solutions",
  },
  {
    label: "Performance",
    to: "/performance-engineering",
  },
  {
    label: "Engineering",
    to: "/engineering",
  },
  {
    label: "Products",
    to: "/products",
  },
  {
    label: "Industries",
    to: "/industries",
  },
  {
    label: "Case Studies",
    to: "/case-studies",
  },
  {
    label: "About",
    to: "/about",
  },
];
export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark">
            T<span>.</span>
          </span>
          <span className="brand-copy">
            TRACE<small>TECHNOLOGIES</small>
          </span>
        </Link>
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary-navigation"
          className={open ? "main-nav open" : "main-nav"}
          aria-label="Primary navigation"
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={close}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="nav-cta">
          Contact <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand light">
              <span className="brand-mark">
                T<span>.</span>
              </span>
              <span className="brand-copy">
                TRACE<small>TECHNOLOGIES</small>
              </span>
            </Link>
            <p>Technology that moves your business forward.</p>
          </div>
          <div>
            <h4>Solutions</h4>
            <Link to="/ai-solutions">AI Solutions</Link>
            <Link to="/performance-engineering">Performance Engineering</Link>
            <Link to="/engineering">Software Engineering</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/case-studies">Case Studies</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Products</h4>
            <a href="https://loadtracer.com" target="_blank" rel="noreferrer">
              LoadTracer
            </a>
            <span className="footer-detail">Other verified products: none listed</span>
          </div>
          <div className="footer-connect">
            <h4>Connect</h4>
            <a href="mailto:info@tracet.net">Email</a>
            <span className="footer-detail">Phone · details to be confirmed</span>
            <span className="footer-detail">
              LinkedIn · profile to be confirmed
            </span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Trace Technologies. All rights reserved.</span>
          <span>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
export function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
