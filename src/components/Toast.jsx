import { CheckCircle, X } from "lucide-react";
import { useCart } from "../context/CartContext";

function Toast() {
    const { notification, dismissNotification } = useCart();

    if (!notification) return null;

    return (
        <div className="toast">
            <CheckCircle size={22} />
            <span>{notification}</span>

            <button onClick={dismissNotification}>
                <X size={17} />
            </button>
        </div>
    );
}

export default Toast;
