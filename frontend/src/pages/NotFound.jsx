import { Link } from "react-router-dom";
import "../App.css";

const NotFound = () => {
  return (
    <div className="notfound-container">
      <h1>404 - Page Not Found</h1>
      <p>The page you’re looking for doesn’t exist or has been moved.</p>
      <Link className="back-home-btn" to="/">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
