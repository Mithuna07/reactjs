import { Link } from "react-router-dom";
import products from "./data";

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <Link to="/cart">
        <button>View Cart</button>
      </Link>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "10px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{ border: "1px solid black", padding: "10px" }}
          >
            <img src={p.image} alt={p.name} width="120" />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <Link to={`/product/${p.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
