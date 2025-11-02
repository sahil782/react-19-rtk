import { useReducer } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";

const AddtoCart = () => {
  const cartSelector = useSelector((state) => state.cart.items.length);

  return (
    <Link to="/cart">
    <div className="cart">
      <span className="cart-icon">🛍️</span>
      <span className="cart-count">{cartSelector}</span>
    </div>
    </Link>
  );
};

export default AddtoCart;
