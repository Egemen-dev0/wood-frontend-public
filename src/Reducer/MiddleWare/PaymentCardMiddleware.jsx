import { binCheckResponseReceived, GET_CARD_INSTALLMENT_INFO } from "../../Actions/PaymentCardActions";
import { getPaymentCardInstallmentInfo } from "../../ApiRelated/paymentcard";

export const paymentCardMiddleWare = (store) => (next) => async (action) => {
  if (action.type === GET_CARD_INSTALLMENT_INFO) {
    const { cardNumber, price } = action.payload;

    try {
      const installmentResponse = await getPaymentCardInstallmentInfo(
        cardNumber,
        price
      );
      if (installmentResponse){
        store.dispatch(binCheckResponseReceived(installmentResponse.installmentDetails))
      }
    } catch (error) {}
  }
  return next(action)
};
