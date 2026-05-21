import "./Nav.css";
import { Link } from "react-router-dom";
import { useContext } from "react";
import myContext from "../pages/Context";

function Nav() {
  const { setIsLoggedIn } = useContext(myContext);
  return (
    <div className="nav">
      <div id="title">
        <h1>Dude'sMart</h1>
      </div>
      <div id="sources">
        <div className="search">
          <input type="text" placeholder="search"></input>
          <div id="icon">
            <i className="bi bi-search"></i>
          </div>
        </div>
        <div id="links">
          <Link to="/">home</Link>
          <Link to="/products">products</Link>
          <Link to="/contact">contact</Link>
          <Link to="/profile">profile</Link>
        </div>
      </div>
      <div id="cart">
        <Link to="/addtocart">
          <i className="bi bi-bag-check" id="bag"></i>
        </Link>
        <i className="bi bi-heart" id="wishlist"></i>
        <div>
          <button
            onClick={() => {
              setIsLoggedIn(false);
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
export default Nav;
