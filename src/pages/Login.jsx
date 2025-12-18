import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulación de backend
    setTimeout(() => {
      if (correo === "admin@biblioteca.com" && password === "123456") {
        setLoading(false);
        navigate("/reserva");
      } else {
        setLoading(false);
        setError("Correo o contraseña incorrectos");
      }
    }, 1200);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Iniciar sesión</h2>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Correo</label>
          <input
            type="email"
            placeholder="Ingrese su correo"
            style={styles.input}
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <label style={styles.label}>Contraseña</label>
          <input
            type="password"
            placeholder="Ingrese su contraseña"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Olvidé mi contraseña */}
          <div style={styles.forgot}>
            <a href="#" style={styles.link}>
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button style={styles.button} disabled={loading}>
            {loading ? "Validando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#2C3E50",
  },
  card: {
    background: "#34495E",
    padding: "32px",
    borderRadius: "14px",
    width: "360px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
  },
  title: {
    textAlign: "center",
    marginBottom: "24px",
    color: "#ECF0F1",
    fontSize: "22px",
  },
  label: {
    fontSize: "14px",
    color: "#BDC3C7",
    marginTop: "12px",
    display: "block",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginTop: "6px",
    borderRadius: "10px",
    border: "1px solid #7F8C8D",
    outline: "none",
    fontSize: "14px",
    backgroundColor: "#34495E",
    color: "#ECF0F1",
  },
  forgot: {
    textAlign: "right",
    marginTop: "10px",
  },
  link: {
    fontSize: "13px",
    color: "#1ABC9C",
    textDecoration: "none",
    cursor: "pointer",
  },
  button: {
    width: "100%",
    marginTop: "22px",
    padding: "14px",
    background: "#1ABC9C",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "14px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  error: {
    color: "#E74C3C",
    marginTop: "12px",
    fontSize: "14px",
    textAlign: "center",
  },
};

export default Login;
