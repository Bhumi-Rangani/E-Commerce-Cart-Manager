import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ShoppingCart,
    Check,
    Heart
} from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
    const {
        addToCart,
        addToWishlist,
        removeFromWishlist,
        isWishlisted
    } = useCart();

    const [added, setAdded] = useState(false);
    const wished = isWishlisted(product.id);

    const handleAddToCart = () => {
        if (added) return;

        addToCart(product);
        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 1200);
    };

    const handleWishlist = () => {
        if (wished) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <div className="product-card">
            <div className="product-image-wrapper">
                <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} />
                </Link>

                <button
                    className={`wishlist-btn ${wished ? "wishlisted" : ""}`}
                    onClick={handleWishlist}
                    aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                    title={wished ? "Remove from wishlist" : "Add to wishlist"}
                >
                    <Heart
                        size={20}
                        fill={wished ? "currentColor" : "none"}
                    />
                </button>
            </div>

            <div className="product-info">
                <span className="category">{product.category}</span>
                <h3>{product.name}</h3>
                <h4>₹{product.price.toLocaleString("en-IN")}</h4>

                <button
                    className={added ? "added-btn" : ""}
                    onClick={handleAddToCart}
                    disabled={added}
                >
                    {added ? (
                        <>
                            <Check size={17} /> Added to Cart
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={17} /> Add to Cart
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
