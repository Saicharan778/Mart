import "./Products.css";
import { useState, useEffect } from "react";
import { addToCart, getItems } from "./Products.js";
import { filterProducts } from "./Products.js";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
function Products() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    getItems(setItems);
  }, []);
  const dispatch = useDispatch();
  return (
    <div>
      <section className="container-ad">
        <div id="content">
          <h1>Electronic Items</h1>
          <p>
            Upgrade your lifestyle with the latest electronic gadgets Shop
            smartphones, laptops, wearables, and accessories Top brands with
            guaranteed quality and warranty Exclusive deals and exciting
            discounts available now Fast delivery, secure payments, easy returns
            Shop smart. Shop electronics you can trust. Upgrade your lifestyle
            with the latest electronic gadgets Shop smartphones, laptops,
            wearables, and accessories Top brands with guaranteed quality and
            warranty Exclusive deals and exciting discounts available now Fast
            delivery.
          </p>
        </div>
      </section>
      <section className="product-category">
        <div>
          <input
            type="radio"
            name="category"
            id="All"
            defaultChecked
            value="All"
            onChange={() => {
              filterProducts(null, setItems);
            }}
          />
          <label htmlFor="All">All</label>
        </div>
        <div>
          <input
            type="radio"
            value="electronics"
            id="electronics"
            name="category"
            onChange={() => {
              filterProducts("electronics", setItems);
            }}
          />
          <label htmlFor="electronics">Electronics</label>
        </div>
        <div>
          <input
            type="radio"
            value="jewelery"
            id="jewelery"
            name="category"
            onChange={() => {
              filterProducts("jewelery", setItems);
            }}
          />
          <label htmlFor="jewelery">Jewelery</label>
        </div>
        <div>
          <input
            type="radio"
            value="men"
            id="men"
            name="category"
            onChange={() => {
              filterProducts("men's clothing", setItems);
            }}
          />
          <label htmlFor="men">Men's</label>
        </div>
        <div>
          <input
            type="radio"
            value="women"
            id="women"
            name="category"
            onChange={() => {
              filterProducts("women's clothing", setItems);
            }}
          />

          <label htmlFor="women">Women's</label>
        </div>
      </section>
      <section className="product-items">
        {items.map(function (item) {
          return (
            <div id="card">
              <img src={item.image} height={250} />
              <h3>{item.title}</h3>
              <h3>$ {item.price}</h3>
              <Link to={`/product-details/${item.id}`}>
                <button id="product-details">Product Details</button>
              </Link>
              <button
                id="add-to-cart"
                onClick={() => {
                  addToCart(item, dispatch);
                }}
              >
                Add to Cart
              </button>
            </div>
          );
        })}
      </section>
    </div>
  );
}
export default Products;
