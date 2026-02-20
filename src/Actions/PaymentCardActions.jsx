export const GET_CARD_INSTALLMENT_INFO = "GET_CARD_INSTALLMENT_INFO"
export const UPDATE_FORM_FIELD = "UPDATE_FORM_FIELD";
export const RESET_FORM = "RESET_FORM";
export const BIN_CHECK_RESPONSE = "BIN_CHECK_RESPONSE"

export const getCardInstallmentInfo = (cardNumber, price) =>{
    return {
      type: GET_CARD_INSTALLMENT_INFO,
      payload: {cardNumber, price}
    }
  };

export const binCheckResponseReceived = (installmentResponse) =>{
return {
  type: BIN_CHECK_RESPONSE,
  payload: installmentResponse
}
};

export const updateFormField = (field, value) => {
  return {
    type: UPDATE_FORM_FIELD,
    payload: { field, value },
  };
};