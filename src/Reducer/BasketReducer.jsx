import { UPDATE_CART, CLEAR_CART } from "../Actions/BasketActions";
import { CLEAR_USER } from "../Actions/UserActions";

export const InitialBasketState = {
  cartItems: [],
};

export function basketReducer(state = InitialBasketState, action) {
  switch (action.type) {
    case UPDATE_CART:
      return {
        ...state,
        cartItems: action.payload,
      };

    case CLEAR_CART:
      return {
        ...state,
        cartItems: [],
      };

    case CLEAR_USER:
      return InitialBasketState;

    default:
      return state;
  }
}
