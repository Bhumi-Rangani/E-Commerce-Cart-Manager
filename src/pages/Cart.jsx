import { Link } from "react-router-dom";
import { Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
    const {
        cart,
        cartTotal,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity
    } = useCart();

    if (cart.length === 0) {
        return (
            <div className="empty-cart">
                <h2>Your Cart is Empty!</h2>
                <p>Add some products to get started.</p>
                <Link to="/" className="primary-btn">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container">
            <h2 className="section-title">Shopping Cart</h2>

            <div className="cart-layout">
                <div className="cart-items">
                    {cart.map(item => (
                        <div className="cart-item" key={item.id}>
                            <img src={item.image} alt={item.name} />

                            <div className="cart-item-info">
                                <h3>{item.name}</h3>

                                <p>
                                    ₹{item.price.toLocaleString("en-IN")}
                                </p>

                                <div className="quantity">
                                    <button
                                        onClick={() => decreaseQuantity(item.id)}
                                        aria-label="Decrease quantity"
                                    >
                                        <Minus size={15} />
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => increaseQuantity(item.id)}
                                        aria-label="Increase quantity"
                                    >
                                        <Plus size={15} />
                                    </button>
                                </div>
                            </div>

                            <div className="cart-item-actions">
                                <strong>
                                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                </strong>

                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    <Trash2 size={17} />
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="order-summary">
                    <h3>Order Summary</h3>

                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>
                            ₹{cartTotal.toLocaleString("en-IN")}
                        </span>
                    </div>

                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>

                    <hr />

                    <div className="summary-row total">
                        <strong>Total</strong>
                        <strong>
                            ₹{cartTotal.toLocaleString("en-IN")}
                        </strong>
                    </div>

                    <Link to="/checkout" className="primary-btn checkout-btn">
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Cart;
