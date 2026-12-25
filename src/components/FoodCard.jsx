import { Link } from "react-router";

function FoodCard({ food, addToCart }) {
  return (
    <div className="food-card">

      <div className="food-icon">
        {food.icon}
      </div>

      <h3>{food.name}</h3>

      <p>Category: {food.category}</p>

      <h3>${food.price.toFixed(2)}</h3>

      {!food.available && (
        <p className="sold-out">Sold Out</p>
      )}

      <Link
        className="detail-link"
        to={`/menu/${food.id}`}
      >
        View Details
      </Link>

      <button
        disabled={!food.available}
        onClick={() => addToCart(food)}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default FoodCard;