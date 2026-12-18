import {
    createContext,
    useContext,
    useEffect,
    useReducer,
    useRef,
    useState
} from "react";

const CartContext = createContext();

const cartReducer = (state, action) => {
    switch (action.type) {
        case "ADD_TO_CART": {
            const existing = state.find(item => item.id === action.payload.id);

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

const getInitialCart = () => {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
        return [];
    }
};

export const CartProvider = ({ children }) => {
    const [cart, dispatch] = useReducer(cartReducer, [], getInitialCart);
 
    const [notification, setNotification] = useState("");
    const notificationTimer = useRef(null);

    useEffect(() => {
        return () => clearTimeout(notificationTimer.current);
    }, []);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);


    const addToCart = product => {
        dispatch({ type: "ADD_TO_CART", payload: product });

        setNotification(`${product.name} added to cart successfully!`);

        clearTimeout(notificationTimer.current);

        notificationTimer.current = setTimeout(() => {
            setNotification("");
        }, 2500);
    };

    const removeFromCart = id =>
        dispatch({ type: "REMOVE_FROM_CART", payload: id });

    const increaseQuantity = id =>
        dispatch({ type: "INCREASE", payload: id });

    const decreaseQuantity = id =>
        dispatch({ type: "DECREASE", payload: id });

    const clearCart = () => dispatch({ type: "CLEAR_CART" });

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // new function added 
    const dismissNotification = () => {
        clearTimeout(notificationTimer.current);
        setNotification("");
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                cartCount,
                cartTotal,
                notification,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                clearCart,
                dismissNotification
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
