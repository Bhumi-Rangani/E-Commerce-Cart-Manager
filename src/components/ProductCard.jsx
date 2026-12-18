import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        if (added) return;

        addToCart(product);
        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 1200);
    };

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
            </Link>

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
