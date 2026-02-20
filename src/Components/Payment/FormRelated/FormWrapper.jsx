import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { init3DOrderAction } from "../../../Actions/OrderActions";
import { useNavigate } from "react-router-dom";
import PriceDisplay from "./PriceDisplay";
import InputField from "./InputField";
import ExpiryDateField from "./ExpiryDateField";
import SubmitButton from "./SubmitButton";
import {
  getCardInstallmentInfo,
  updateFormField,
} from "../../../Actions/PaymentCardActions";
import InstallmentDetails from "./installmentDetails";
import Agreement from "./Agreement";

const FormWrapper = ({ totalPrice }) => {
  const dispatch = useDispatch();
  const billingAddress = useSelector((state) => 
    state.user.addresses?.find(addr => addr.billing) || 
    state.user.addresses?.find(addr => addr.primary) || 
    state.user.addresses?.[0]
  );
  const navigate = useNavigate();
  const actualFormData = useSelector((state) => state.paymentCard);
  const { installmentDetails, cardNumber} = actualFormData;
  const [selectedInstallment, setSelectedInstallment] = useState(null);
  const [previousFirstSix, setPreviousFirstSix] = useState("");
  const [isAgreed, setIsAgreed] = useState(false);

const isInstallmentDetailsNotEmpty =
    Array.isArray(installmentDetails) && installmentDetails.length > 0;

  useEffect(() => {
    dispatch(updateFormField("price", totalPrice.toFixed(2)));
  }, [totalPrice, dispatch]);


  useEffect(() => {
    if (cardNumber.length >= 6) {
      const firstSixDigits = cardNumber.slice(0, 6);

      if (firstSixDigits !== previousFirstSix) {
        dispatch(getCardInstallmentInfo(firstSixDigits, totalPrice));
        setPreviousFirstSix(firstSixDigits);
      }
    }
  }, [cardNumber, totalPrice, dispatch, previousFirstSix]);


  const handleChange = (e) => {
    const { name, value } = e.target;

    dispatch(updateFormField(name, value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedInstallmentDetails =
    selectedInstallment !== null
      ? installmentDetails[0]?.installmentPrices[selectedInstallment]
      : null;

    const paymentDetails = {
      price: actualFormData.price,
      paymentCard: {
        cardHolderName: actualFormData.cardholderName,
        cardNumber: cardNumber,
        expireMonth: actualFormData.expiryMonth,
        expireYear: actualFormData.expiryYear,
        cvc: actualFormData.cvc,
      },
      billingAddress: billingAddress,
      installment: selectedInstallmentDetails?.installmentNumber,
      paidPrice: selectedInstallmentDetails?.totalPrice
    };

    dispatch(init3DOrderAction(paymentDetails));
    navigate("/3d-secure");
  };

  const handleAgreementChange = (agreed) => {
    setIsAgreed(agreed);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto p-4 bg-inherit shadow rounded"
    >
      <h2 className="text-xl font-bold mb-4">Payment Details</h2>
      <PriceDisplay price={actualFormData.price} />
      <InputField
        label="Cardholder Name"
        name="cardholderName"
        value={actualFormData.cardholderName}
        onChange={handleChange}
        required
      />
      <InputField
        label="Card Number"
        name="cardNumber"
        value={actualFormData.cardNumber}
        onChange={handleChange}
        maxLength="16"
        required
      />
      <ExpiryDateField
        expiryMonth={actualFormData.expiryMonth}
        expiryYear={actualFormData.expiryYear}
        onChange={handleChange}
      />
      <InputField
        label="CVC"
        name="cvc"
        value={actualFormData.cvc}
        onChange={handleChange}
        maxLength="3"
        required
        type="password"
      />

      {isInstallmentDetailsNotEmpty && (
        <InstallmentDetails 
        details={installmentDetails} 
        selectedInstallment ={selectedInstallment}
        setSelectedInstallment={setSelectedInstallment}
        />

      )}
      <Agreement onAgreementChange={handleAgreementChange} />
      <SubmitButton disabled={!isAgreed} />
    </form>
  );
};

export default FormWrapper;
