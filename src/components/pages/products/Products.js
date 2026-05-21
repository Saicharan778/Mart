import axios from "axios";
var url = "https://fakestoreapi.com/products";

export function getItems(setItems) {
  axios
    .get(url)
    .then(function (response) {
      console.log(response);
      setItems(response.data);
    })
    .catch(function (error) {
      console.log("something went wrong");
    });
}

export function filterProducts(category, setItems) {
  if (category) {
    axios
      .get(url)
      .then(function (res) {
        setItems(
          res.data.filter((item) => {
            return item.category === category;
          }),
        );
      })
      .catch(function (error) {
        return getItems(setItems);
      });
  } else {
    getItems(setItems);
  }
}
export function addToCart(item, dispatch) {
  dispatch({ type: "addToCart", data: item });
}
