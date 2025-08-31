import { useParams, Link } from "react-router-dom";
import products from "./data";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id); // compare as string

  if (!product) {
    return (
      <div>
        <h2>Product not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} width="200" />
      <p>{product.description}</p>
      <p><b>Price:</b> ₹{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
      <br /><br />
      <Link to="/">⬅ Back to Home</Link>
    </div>
  );
}

export default ProductDetails;