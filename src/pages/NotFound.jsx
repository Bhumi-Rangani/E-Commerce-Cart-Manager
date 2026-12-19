import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

function NotFound() {
    return (
        <div className="empty-cart not-found">
            <AlertCircle size={55} />
            <h1>404 - Page Not Found</h1>
            <p>Sorry, the page you are looking for does not exist.</p>
            <Link to="/" className="primary-btn">
                Back to Home
            </Link>
        </div>
    );
}

export default NotFound;
