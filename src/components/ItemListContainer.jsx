function ItemListContainer({ greeting }) {
  return (
    <main style={styles.container}>
      <h1>{greeting}</h1>
    </main>
  )
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px"
  }
}

export default ItemListContainer