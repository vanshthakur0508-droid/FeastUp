import { logo } from "../utils/constants";
const Header = () => {
  return (
    <div className="header">
      <div className="name">
        <div className="logo-container">
          <img className="logo" src={logo} alt="App Logo" />
        </div>
        <h2>FeastUp</h2>
      </div>
      <div className="nav-container">
        <ul className="nav-items">
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};
export default Header;