import api from "../services/api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function Reserva() {
  const navigate = useNavigate();

  const [libros, setLibros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Simulación de API
  useEffect(() => {
    setTimeout(async () => {
      try {
        //simulacion de llamada real
        //const response = await api.get("/libros");
        //setLibros(response.data);

        setLibros([
          { id: 1, titulo: "Introducción a la Programación", autor: "Juan Pérez" },
          { id: 2, titulo: "Estructuras de Datos", autor: "María López" },
          { id: 3, titulo: "Ingeniería de Software", autor: "Carlos Ramos" },
        ]);

        setLoading(false);
      } catch (err) {
        setError("No se pudo conectar al servidor");
        setLoading(false);
      }
    }, 1500);
  }, []);

  const reservarLibro = (libro) => {
    navigate("/confirmacion", { state: libro });
  };

  return (
    <Layout>
      <div style={styles.container}>
        <h1>📚 Reserva de Libros</h1>

        {loading && <p>Cargando libros...</p>}
        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.list}>
          {libros.map((libro) => (
            <div key={libro.id} style={styles.card}>
              <h3>{libro.titulo}</h3>
              <p>{libro.autor}</p>
              <button
                style={styles.button}
                onClick={() => reservarLibro(libro)}
              >
                Reservar
              </button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

const styles = {
  container: {
    padding: "40px",
    color: "#ECF0F1",
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#34495E",
    padding: "20px",
    borderRadius: "12px",
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    background: "#1ABC9C",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    cursor: "pointer",
  },
  error: {
    color: "#E74C3C",
    marginTop: "20px",
  },
};

export default Reserva;
