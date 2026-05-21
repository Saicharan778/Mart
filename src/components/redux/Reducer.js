import { toast } from "react-toastify";

export const myReducer = (state = { name: "", cart: [] }, action) => {
  if (action.type === "addToCart") {
    state = {
      ...state,
      cart: [...state.cart, action.data],
    };
    toast(" product added to cart", { className: "notification" });
  }
  return state;
};
