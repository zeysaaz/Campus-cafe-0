import { useParams, Link } from "react-router";
import { menu } from "../data/menu";

function FoodDetail({ addToCart }) {

  const { id } = useParams();

  const food = menu.find(
    (item) => item.id === Number(id)
  );

  if (!food) {
    return (
      <div className="container">
        <h2>Item not found</h2>

        <Link to="/menu">
          Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="container detail-page">

      <h1>{food.icon} {food.name}</h1>

      <p>Category: {food.category}</p>

      <h2>Price: ${food.price.toFixed(2)}</h2>

      {!food.available && (
        <p className="sold-out">
          Sold Out
        </p>
      )}

      <button
        disabled={!food.available}
        onClick={() => addToCart(food)}
      >
        Add to Cart
      </button>

      <br />

      <Link to="/menu">
        Back to Menu
      </Link>

    </div>
  );
}

export default FoodDetail;