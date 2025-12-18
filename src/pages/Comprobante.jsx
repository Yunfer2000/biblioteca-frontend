import Layout from "../components/Layout";

function Comprobante() {
  return (
    <Layout>
      <div style={styles.container}>
        <h1>🧾 Comprobante</h1>
        <p>Reserva registrada correctamente.</p>
      </div>
    </Layout>
  );
}

const styles = {
  container: {
    padding: "40px",
    color: "#ECF0F1",
  },
};

export default Comprobante;
