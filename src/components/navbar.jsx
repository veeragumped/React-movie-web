import { Link } from 'react-router-dom';
import '../Css/Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/React-movie-web/">Movie App</Link>
      </div>
      <div className="navbar-links">
        <Link to="/React-movie-web/" className="nav-link">
          Home
        </Link>
        <Link to="/favorite" className="nav-link">
          Favorites
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
