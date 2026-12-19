import {
    createContext,
    useContext,
    useEffect,
    useReducer,
    useRef,
    useState
} from "react";

const CartContext = createContext();

const readStorage = (key, fallback) => {
    try {
        const saved = JSON.parse(localStorage.getItem(key));
        return saved ?? fallback;
    } catch {
        return fallback;
    }
};

const cartReducer = (state, action) => {
    switch (action.type) {
        case "ADD_TO_CART": {
            const existing = state.find(
                item => item.id === action.payload.id
            );

            if (existing) {
                return state.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...state, { ...action.payload, quantity: 1 }];
        }

        case "REMOVE_FROM_CART":
            return state.filter(item => item.id !== action.payload);

        case "INCREASE":
            return state.map(item =>
                item.id === action.payload
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );

        case "DECREASE":
            return state
                .map(item =>
                    item.id === action.payload
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0);

        case "CLEAR_CART":
            return [];

        default:
            return state;
    }
};

export const CartProvider = ({ children }) => {
    const [cart, dispatch] = useReducer(
        cartReducer,
        [],
        () => readStorage("cart", [])
    );

    const [wishlist, setWishlist] = useState(
        () => readStorage("wishlist", [])
    );

    const [notification, setNotification] = useState("");
    const notificationTimer = useRef(null);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }, [wishlist]);

    useEffect(() => {
        return () => clearTimeout(notificationTimer.current);
    }, []);

    const showNotification = message => {
        clearTimeout(notificationTimer.current);
        setNotification(message);

        notificationTimer.current = setTimeout(() => {
            setNotification("");
        }, 2500);
    };

    const dismissNotification = () => {
        clearTimeout(notificationTimer.current);
        setNotification("");
    };

    // Cart functions
    const addToCart = product => {
        dispatch({ type: "ADD_TO_CART", payload: product });
        showNotification(`${product.name} added to cart successfully!`);
    };

    const removeFromCart = id => {
        dispatch({ type: "REMOVE_FROM_CART", payload: id });
    };

    const increaseQuantity = id => {
        dispatch({ type: "INCREASE", payload: id });
    };

    const decreaseQuantity = id => {
        dispatch({ type: "DECREASE", payload: id });
    };

    const clearCart = () => {
        dispatch({ type: "CLEAR_CART" });
    };

    // Wishlist functions
    const addToWishlist = product => {
        setWishlist(prev => {
            if (prev.some(item => item.id === product.id)) {
                return prev;
            }

            return [...prev, product];
        });

        showNotification(`${product.name} added to wishlist!`);
    };

    const removeFromWishlist = id => {
        setWishlist(prev => prev.filter(item => item.id !== id));
        showNotification("Product removed from wishlist.");
    };

    const isWishlisted = id => {
        return wishlist.some(item => item.id === id);
    };

    // Cart calculations
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                cartCount,
                cartTotal,

                wishlist,
                addToWishlist,
                removeFromWishlist,
                isWishlisted,

                notification,
                dismissNotification,

                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);