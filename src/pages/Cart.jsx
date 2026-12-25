import { useState } from "react";
import { Link } from "react-router";

function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeItem,
  clearCart
}) {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Calculate Total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // Calculate Quantity
  const totalQty = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  // Submit Order
  function handleSubmit(e) {

    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^\d{9,10}$/.test(phone)) {
      newErrors.phone =
        "Phone must be 9 to 10 digits";
    }

    if (!pickup) {
      newErrors.pickup =
        "Please choose pickup time";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    if (cart.length === 0) {
      return;
    }

    setSuccess(
      `Thank you, ${name}! Your order will be ready at ${pickup}.`
    );

    clearCart();
  }

  return (
    <div className="container">

      <h1>Shopping Cart 🛒</h1>

      {/* Success Message */}
      {success ? (

        <div className="success">
          <h2>{success}</h2>
        </div>

      ) : cart.length === 0 ? (

        /* Empty Cart */
        <div>
          <h2>Your cart is empty</h2>

          <Link to="/menu">
            Go to Menu
          </Link>
        </div>

      ) : (

        /* Cart Has Items */
        <>

          {cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <h3>
                {item.icon} {item.name}
              </h3>

              <p>
                Price: ${item.price.toFixed(2)}
              </p>

              <p>
                Subtotal: $
                {(item.price * item.qty).toFixed(2)}
              </p>

              <div className="quantity">

                <button
                  onClick={() => decreaseQty(item.id)}
                >
                  -
                </button>

                <span>{item.qty}</span>

                <button
                  onClick={() => increaseQty(item.id)}
                >
                  +
                </button>

                <button
                  className="remove"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

          <div className="total-box">

            <h3>Total Quantity: {totalQty}</h3>

            <h2>
              Total: ${total.toFixed(2)}
            </h2>

          </div>

          <hr />

          {/* Order Form */}
          <h2>Order Information</h2>

          <form onSubmit={handleSubmit}>

            <label>Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            {errors.name && (
              <p className="error">
                {errors.name}
              </p>
            )}

            <label>Phone</label>

            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            {errors.phone && (
              <p className="error">
                {errors.phone}
              </p>
            )}

            <label>Pickup Time</label>

            <select
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
            >
              <option value="">
                Select pickup time
              </option>

              <option value="11:30">
                11:30
              </option>

              <option value="12:00">
                12:00
              </option>

              <option value="12:30">
                12:30
              </option>

            </select>

            {errors.pickup && (
              <p className="error">
                {errors.pickup}
              </p>
            )}

            <button type="submit">
              Place Order
            </button>

          </form>

        </>

      )}

    </div>
  );
}

export default Cart;