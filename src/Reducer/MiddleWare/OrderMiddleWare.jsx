import { clearCart } from "../../Actions/BasketActions";
import { INIT_ORDER, orderSuccess } from "../../Actions/OrderActions";
import { initOrder } from "../../ApiRelated/order";

const orderMiddleWare = (store) => (next) => async (action) => {
  if (action.type === INIT_ORDER) {
    const userId = action.payload;

    // Add validation for userId
    if (!userId) {
      console.error("OrderMiddleware: No userId provided");
      return next(action);
    }

    try {
      console.log("OrderMiddleware: Initiating order for userId:", userId);
      let order = await initOrder(userId);

      if (order) {
        console.log("OrderMiddleware: Order created successfully:", order);
        store.dispatch(orderSuccess(order));
        store.dispatch(clearCart());
      } else {
        console.error("Failed to create the order: No response from server");
      }
    } catch (error) {
      console.error("Error creating the order:", error);
      // You might want to dispatch an error action here
      alert("Sipariş oluşturulurken bir hata oluştu. Lütfen tekrar deneyiniz.");
    }
  }

  return next(action);
};

export default orderMiddleWare;