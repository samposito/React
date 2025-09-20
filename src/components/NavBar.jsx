import CartWidget from "./CartWidget"

function NavBar() {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <h2>MiTienda</h2>
      </div>
      <nav style={styles.nav}>
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Ofertas</a>
        <a href="#">Contacto</a>
      </nav>
      <CartWidget />
    </header>
  )
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0d6efd",
    padding: "10px 20px",
    color: "white"
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold"
  },
  nav: {
    display: "flex",
    gap: "15px"
  }
}

export default NavBar