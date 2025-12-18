import Sidebar from "./Sidebar";

function Layout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <main style={styles.content}>{children}</main>
    </div>
  );
}

const styles = {
  content: {
    marginLeft: "220px",
    width: "100%",
    minHeight: "100vh",
    background: "#2C3E50",
  },
};

export default Layout;
