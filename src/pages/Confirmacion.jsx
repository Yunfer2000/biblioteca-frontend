import Layout from "../components/Layout";
import { useLocation, useNavigate } from "react-router-dom";

function Confirmacion() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate("/reserva");
    return null;
  }

  return (
    <Layout>
      <div style={styles.container}>
        <h1>Confirmación</h1>
        <p>Libro: {state.titulo}</p>
        <p>Autor: {state.autor}</p>

        <button
          style={styles.button}
          onClick={() => navigate("/comprobante")}
        >
          Confirmar
        </button>
      </div>
    </Layout>
  );
}

const styles = {
  container: {
    padding: "40px",
    color: "#ECF0F1",
  },
  button: {
    marginTop: "20px",
    padding: "12px",
    background: "#1ABC9C",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
  },
};

export default Confirmacion;
