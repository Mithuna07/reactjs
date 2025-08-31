import { Link } from "react-router-dom";

function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
          >
            <img src={item.image} alt={item.name} width="100" />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))
      )}
      {cart.length > 0 && <h2>Total: ₹{total}</h2>}
      <button disabled={cart.length === 0}>Proceed to Checkout</button>
      <br />
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default Cart;
