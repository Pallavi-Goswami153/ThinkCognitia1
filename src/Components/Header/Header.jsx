import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <Link to="/" className="title" aria-label="ThinkCognitia — Start IQ check">
        ThinkCognitia
      </Link>
      <hr className="divider" />
    </div>
  );
};

export default Header;
