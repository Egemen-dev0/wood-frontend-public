import {
  INIT_ORDER_SUCCESS,
  THIS_ORDER_COMPLETED,
  THREED_ORDER_SUCCESS,
} from "../Actions/OrderActions";
import { CLEAR_USER } from "../Actions/UserActions";

export const InitialOrderState = {
  orderId: null,
  soldProducts: [],
  paymentStatus: false,
  orderedAt: null,
  threeDSHtmlContent: "",
  status: "",
};

export function orderReducer(state = InitialOrderState, action) {
  switch (action.type) {
    case INIT_ORDER_SUCCESS:
      return {
        ...state,
        orderId: action.payload.orderId,
        soldProducts: action.payload.soldProducts,
        paymentStatus: action.payload.paid,
        orderedAt: action.payload.createdAt,
      };
    case THREED_ORDER_SUCCESS:
      return {
        ...state,
        orderId: action.payload.orderId,
        soldProducts: action.payload.soldProducts,
        paymentStatus: action.payload.paid,
        orderedAt: action.payload.createdAt,
        threeDSHtmlContent: action.payload.paymentHtml,
      };

    case THIS_ORDER_COMPLETED:
      return {
        orderId: action.payload.orderId,
        soldProducts: action.payload.soldProducts,
        paymentStatus: action.payload.paid,
        orderedAt: action.payload.createdAt,
        threeDSHtmlContent: action.payload.paymentHtml,
        status: action.payload.status
      };

    case CLEAR_USER:
      return InitialOrderState;

    default:
      return state;
  }
}
