import { Link } from "react-router-dom";
import { Heart, Trash2, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

function Wishlist() {
    const {
        wishlist,
        removeFromWishlist,
        addToCart
    } = useCart();

    if (wishlist.length === 0) {
        return (
            <div className="empty-cart">
                <Heart size={45} />
                <h2>Your Wishlist is Empty!</h2>
                <p>Save products you like and find them here.</p>
                <Link to="/" className="primary-btn">
                    Explore Products
                </Link>
            </div>
        );
    }

    return (
        <div className="container">
            <h2 className="section-title">My Wishlist</h2>

            <div className="product-grid">
                {wishlist.map(product => (
                    <div className="product-card" key={product.id}>
                        <Link to={`/product/${product.id}`}>
                            <img src={product.image} alt={product.name} />
                        </Link>

                        <div className="product-info">
                            <span className="category">
                                {product.category}
                            </span>

                            <h3>{product.name}</h3>

                            <h4>
                                ₹{product.price.toLocaleString("en-IN")}
                            </h4>

                            <button onClick={() => addToCart(product)}>
                                <ShoppingCart size={17} />
                                Add to Cart
                            </button>

                            <button
                                className="remove-wishlist-btn"
                                onClick={() => removeFromWishlist(product.id)}
                            >
                                <Trash2 size={17} />
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Wishlist;
