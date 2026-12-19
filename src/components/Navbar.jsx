import { Link } from "react-router-dom";
import { ShoppingCart, Store, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
    const { cartCount, wishlist } = useCart();

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <Store size={25} />
                ShopEase
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>

                <Link to="/wishlist" className="nav-icon-link">
                    <Heart size={18} />
                    Wishlist
                    <span className="cart-badge">{wishlist.length}</span>
                </Link>

                <Link to="/cart" className="cart-link">
                    <ShoppingCart size={20} />
                    Cart
                    <span className="cart-badge">{cartCount}</span>
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
