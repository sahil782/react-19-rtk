import { Link } from 'react-router';
import AddtoCart from './AddtoCart';
import './Header.css'
const Header = () => {
  return (
    <header className="header">
    <div className="logo">🛒 ShopZone</div>
    <nav className="navbar">
      <ul>
        <li><Link to="/">Home</Link></li>
        {/* <li><a href="#">Products</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li> */}
      </ul>
    </nav>
    <AddtoCart/>
  </header>
  );
};

export default Header;
