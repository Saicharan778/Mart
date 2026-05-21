import { myStore } from "../../redux/MyStore";
import "./AddToCart.css";
import { useSelector } from "react-redux";
function AddToCart() {
  const products = useSelector((store) => {
    return store.cart;
  });
  return (
    <div className="addCart">
      <section className="cartContent">
        <section className="cartHeader">
          <section>Image</section>
          <section>Title</section>
          <section>Price</section>
          <section>Action</section>
        </section>
        <section className="cartBody">
          {products.length > 0 ? (
            products.map(function ({ image, title, price }) {
              return (
                <div className="cartBodyRow">
                  <section>
                    <img src={image} alt="" width="70" height="70" />
                  </section>
                  <section>{title.slice(0, 20)}</section>
                  <section>{price}</section>
                  <section>
                    <button>Remove</button>
                  </section>
                </div>
              );
            })
          ) : (
            <h1 style={{ margin: "50px", textAlign: "center", color: "red" }}>
              No Products are Added
            </h1>
          )}
        </section>
      </section>
      <section className="cartSummary"></section>
    </div>
  );
}
export default AddToCart;
