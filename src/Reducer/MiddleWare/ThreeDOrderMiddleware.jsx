import { clearCart } from "../../Actions/BasketActions";
import { INIT_3D_ORDER, threeDOrderSuccess } from "../../Actions/OrderActions";
import { init3DOrder } from "../../ApiRelated/order";


const threeDOrderMiddleWare = (store) => (next) => async (action) => {
   if (action.type === INIT_3D_ORDER) {
    const partialReq = action.payload;

    try {
        let threeDOrder = await init3DOrder(partialReq);

        if (threeDOrder) {
            store.dispatch(threeDOrderSuccess(threeDOrder));
            store.dispatch(clearCart())
        } else {
            console.error("Failed to create the order: No response from server");
        }
        
    } catch (error) {
        console.error("Error creating the order:", error);
    }
   } 
   return next(action);
}

export default threeDOrderMiddleWare