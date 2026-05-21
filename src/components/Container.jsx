import Login from "./pages/login/Login.jsx";
import { useContext } from "react";
import myContext from "./pages/Context.js";
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import Products from "./pages/products/Products.jsx";
import Home from "./pages/home/Home.jsx";
import Contact from "./pages/contact/Contact.jsx";
import ProductsDetails from "./pages/products-details/ProductsDetails.jsx";
import AddToCart from "./pages/addToCart/AddToCart.jsx";

function Container() {
  const { isLoggedIn } = useContext(myContext);
  return (
    <div>
      {/* {isLoggedIn ? <Home /> : <Login />} */}
      {/* {isLoggedIn ? <Home /> : null} */}
      {isLoggedIn ? (
        <Routes>
          <Route path={"/"} element={<Home />} />
          <Route path={"/products"} element={<Products />} />
          <Route path={"/contact"} element={<Contact />} />
          <Route path={"/product-details/:id"} element={<ProductsDetails />} />
          <Route path={"/addtocart"} element={<AddToCart />} />
        </Routes>
      ) : (
        <Login />
      )}
    </div>
  );
}
export default Container;
