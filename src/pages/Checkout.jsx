import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
    const { cart, cartTotal, clearCart } = useCart();

    const [orderPlaced, setOrderPlaced] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        phone: ""
    });

    const [errors, setErrors] = useState({});

    const getFieldError = (name, value) => {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
            return "This field is required.";
        }

        if (name === "name") {
            if (trimmedValue.length < 3) {
                return "Name must contain at least 3 characters.";
            }

            if (!/^[\p{L}][\p{L}\s.'’-]{2,49}$/u.test(trimmedValue)) {
                return "Enter a valid name (letters only).";
            }
        }

        if (name === "email") {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedValue)) {
                return "Enter a valid email address.";
            }
        }

        if (name === "phone") {
            if (!/^[6-9]\d{9}$/.test(trimmedValue)) {
                return "Enter a valid 10-digit Indian mobile number.";
            }
        }

        if (name === "address") {
            if (trimmedValue.length < 10) {
                return "Address must contain at least 10 characters.";
            }
        }

        return "";
    };

    const handleChange = e => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: getFieldError(name, value)
            }));
        }
    };

    const handleSubmit = e => {
        e.preventDefault();

        const newErrors = {};

        Object.keys(form).forEach(field => {
            const error = getFieldError(field, form[field]);

            if (error) {
                newErrors[field] = error;
            }
        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        setOrderPlaced(true);
        clearCart();
    };

    if (orderPlaced) {
        return (
            <div className="empty-cart">
                <h1>Order Placed Successfully!</h1>

                <p>
                    Thank you for shopping with ShopEase, {form.name}.
                </p>

                <Link to="/" className="primary-btn">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="empty-cart">
                <h2>Your cart is empty!</h2>

                <Link to="/" className="primary-btn">
                    Shop Now
                </Link>
            </div>
        );
    }

    return (
        <div className="container checkout-layout">
            <form
                className="checkout-form"
                onSubmit={handleSubmit}
                noValidate
            >
                <h2>Customer Details</h2>

                <div className="form-group">
                    <label htmlFor="name">Full Name</label>

                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        maxLength={50}
                        className={errors.name ? "input-error" : ""}
                    />

                    {errors.name && (
                        <small className="error-message">
                            {errors.name}
                        </small>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email Address</label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        className={errors.email ? "input-error" : ""}
                    />

                    {errors.email && (
                        <small className="error-message">
                            {errors.email}
                        </small>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>

                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        maxLength={10}
                        className={errors.phone ? "input-error" : ""}
                    />

                    {errors.phone && (
                        <small className="error-message">
                            {errors.phone}
                        </small>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="address">Delivery Address</label>

                    <textarea
                        id="address"
                        name="address"
                        placeholder="Delivery Address"
                        value={form.address}
                        onChange={handleChange}
                        rows={4}
                        className={errors.address ? "input-error" : ""}
                    />

                    {errors.address && (
                        <small className="error-message">
                            {errors.address}
                        </small>
                    )}
                </div>

                <button type="submit" className="primary-btn">
                    Place Order
                </button>
            </form>

            <div className="order-summary">
                <h3>Your Order</h3>

                {cart.map(item => (
                    <p key={item.id}>
                        {item.name} × {item.quantity} — ₹
                        {(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                ))}

                <hr />

                <h3>
                    Total: ₹{cartTotal.toLocaleString("en-IN")}
                </h3>
            </div>
        </div>
    );
}

export default Checkout;
