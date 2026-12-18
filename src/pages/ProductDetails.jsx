import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();

    const product = products.find(item => item.id === Number(id));

    if (!product) {
        return <div className="empty-cart">Product not found! <Link to="/">Go Home</Link></div>;
    }

    return (
        <div className="container details-layout">
            <img src={product.image} alt={product.name} />

            <div>
                <span className="category">{product.category}</span>
                <h1>{product.name}</h1>
                <h2>₹{product.price.toLocaleString("en-IN")}</h2>
                <p>{product.description}</p>
                <button className="primary-btn" onClick={() => addToCart(product)}>
                    Add to Cart
                </button>
                <Link to="/cart" className="back-link"> View Cart</Link>
            </div>
        </div>
    );
}

export default ProductDetails;
