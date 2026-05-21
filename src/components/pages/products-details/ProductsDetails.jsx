import "./ProductsDetails.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
function ProductsDetails() {
  const { id } = useParams();
  const [state, setState] = useState({
    image: "",
    title: "",
    price: "",
    category: "",
    description: "",
    rating: {
      rate: 0,
    },
  });
  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then(function (res) {
        setState(res.data);
      })
      .catch(function (error) {
        console.log("Something went wrong");
      });
  }, [id]);

  return (
    <div className="product_details">
      <section className="img_section">
        <img src={state.image} width={"90%"} height={400} />
      </section>
      <section className="content_section">
        <div className="two_column">
          <div>
            <dl>
              <dt>Product Name : </dt>
              <dd>{state.title}</dd>
            </dl>
          </div>
          <div>
            <dl>
              <dt>Price</dt>
              <dd>{state.price}</dd>
            </dl>
          </div>
        </div>
        <div className="two_column">
          <div>
            <dl>
              <dt>Category</dt>
              <dd>{state.category}</dd>
            </dl>
          </div>
          <div>
            <dl>
              <dt>Rating</dt>
              <dd>{state.rating.rate}</dd>
            </dl>
          </div>
        </div>
        <div id="description">
          <dl>
            <dt>Description : </dt>
            <dd>{state.description}</dd>
          </dl>
        </div>
        <div className="two_column">
          <div>
            <button>Back to Products</button>
          </div>
          <div>
            <button>Add to cart</button>
          </div>
        </div>
      </section>
    </div>
  );
}
export default ProductsDetails;
