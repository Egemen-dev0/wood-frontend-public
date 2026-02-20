import { BIN_CHECK_RESPONSE, RESET_FORM, UPDATE_FORM_FIELD } from "../Actions/PaymentCardActions";
import { CLEAR_USER } from "../Actions/UserActions";

const initialState = {
  cardholderName: "",
  price: "",
  cardNumber: "",
  expiryMonth: "",
  expiryYear: "",
  cvc: "",
  installmentDetails: {}
};

export const paymentCardReducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_FORM_FIELD:
      return {
        ...state,
        [action.payload.field]: action.payload.value,
      };

    case RESET_FORM:
      return initialState;
    
    case BIN_CHECK_RESPONSE:
     return {
        ...state,
        installmentDetails: action.payload
     };
    
    case CLEAR_USER:
    return initialState;

    default:
      return state;
  }
};
