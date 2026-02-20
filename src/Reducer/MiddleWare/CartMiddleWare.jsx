import {
  ADD_TO_CART,
  UPDATE_QUANTITY_2_BACKEND,
  updateCart,
} from "../../Actions/BasketActions";
import { FETCH_USER_SUCCESS } from "../../Actions/UserActions";
import {
  addProdToCart,
  retreiveBasket,
  updateQuantity,
} from "../../ApiRelated/basket";

const cartMiddleware = (store) => (next) => async (action) => {
  if (action.type === ADD_TO_CART) {
    const { productId, quantity } = action.payload;
    try {
      let updatedBasket = await addProdToCart(productId, quantity);
      if (updatedBasket) {
        updatedBasket = JSON.parse(updatedBasket);
        store.dispatch(updateCart(updatedBasket));
      } else {
        console.error("Failed to update cart: No response from server");
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  }

  return next(action);
};

export const retreiveCartMiddleware = (store) => (next) => async (action) => {
  if (action.type === FETCH_USER_SUCCESS) {
    try {
      let retreivedBasket = await retreiveBasket();
      if (retreivedBasket) {
        retreivedBasket = JSON.parse(retreivedBasket);
        store.dispatch(updateCart(retreivedBasket));
      } else {
        console.error(
          "Failed to update cart while retreiveing: No response from server"
        );
      }
    } catch (error) {
      console.error("Error getting the cart info:", error);
    }
  }

  return next(action);
};

export default cartMiddleware;

export const updateQuantity2BackendMiddleWare =
  (store) => (next) => async (action) => {
    if (action.type === UPDATE_QUANTITY_2_BACKEND) {

      const { productId, quantity } = action.payload
      try {
        let basketWithUpdatedQuantity = await updateQuantity(productId, quantity);
        if (basketWithUpdatedQuantity) {
          basketWithUpdatedQuantity = JSON.parse(basketWithUpdatedQuantity);
          store.dispatch(updateCart(basketWithUpdatedQuantity));
        } else {
          console.error(
            "Failed to update cart durin quantity update: No response from server"
          );
        }
      } catch (error) {}
    }
    return next(action);
  };
