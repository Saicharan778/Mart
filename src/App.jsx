import "./App.css";
import Nav from "./components/nav/Nav.jsx";
import Login from "./components/pages/login/Login.jsx";
import Products from "./components/pages/products/Products.jsx";
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import myContext from "./components/pages/Context.js";
import { useState } from "react";
import Container from "./components/Container.jsx";
import { ToastContainer, toast } from "react-toastify";
import Home from "./components/pages/home/Home.jsx";
import Contact from "./components/pages/contact/Contact.jsx";
// import ProductDetails from "./components/pages/products-details/ProductsDetails.jsx";
import ProductsDetails from "./components/pages/products-details/ProductsDetails.jsx";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div>
      {/* <Home /> */}
      <myContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
        {isLoggedIn ? <Nav /> : null}
        <ToastContainer />

        <Container />
      </myContext.Provider>

      {/* <Nav /> */}
      {/* <Contact /> */}
      {/* <ProductDetails /> */}

      {/* <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path={"/products"} element={<Products />} />
        <Route path={"/contact"} element={<Contact />} />
        <Route path={"/product-details/:id"} element={<ProductsDetails />} />
      </Routes> */}
    </div>
  );
}
export default App;
