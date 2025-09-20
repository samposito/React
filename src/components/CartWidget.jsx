function CartWidget() {
  return (
    <div style={styles.cart}>
      🛒 <span style={styles.badge}>3</span>
    </div>
  )
}

const styles = {
  cart: {
    fontSize: "20px",
    position: "relative",
    cursor: "pointer"
  },
  badge: {
    backgroundColor: "red",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
    color: "white",
    position: "absolute",
    top: "-5px",
    right: "-10px"
  }
}

export default CartWidget