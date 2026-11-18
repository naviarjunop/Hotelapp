import { Link } from 'react-router-dom';

function Layout({ children }) {
  return (
    <>
      <header className="header">
        <Link to="/" className="logo">Hotel App</Link>
        <Link to="/add" className="btn">Add Hotel</Link>
      </header>
      <main className="container">{children}</main>
      <footer className="footer">© 2026 Hotel App</footer>
    </>
  );
}

export default Layout;