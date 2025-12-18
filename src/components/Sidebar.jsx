import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>📚 Biblioteca SaaS</h2>

      <nav style={styles.nav}>
        <Link to="/reserva" style={styles.link}>Reserva</Link>
        <Link to="/comprobante" style={styles.link}>Comprobante</Link>
        <button onClick={logout} style={styles.logout}>Cerrar sesión</button>
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    background: "#1F2A36",
    color: "#ECF0F1",
    padding: "20px",
    height: "100vh",
    position: "fixed",
    left: 0,
    top: 0,
  },
  logo: {
    marginBottom: "30px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  link: {
    color: "#ECF0F1",
    textDecoration: "none",
    padding: "10px",
    borderRadius: "8px",
    background: "#2C3E50",
  },
  logout: {
    marginTop: "30px",
    padding: "10px",
    background: "#C0392B",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Sidebar;
