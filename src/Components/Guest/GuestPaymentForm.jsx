import { useState, useEffect } from "react";
import InputField from "../Payment/FormRelated/InputField";
import { CreditCard, Lock, Shield } from "lucide-react";

const GuestPaymentForm = ({ totalPrice, onPaymentChange }) => {
  const [paymentData, setPaymentData] = useState({
    cardHolderName: "",
    cardNumber: "",
    expireMonth: "",
    expireYear: "",
    cvc: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedPayment = {
      ...paymentData,
      [name]: value,
    };
    setPaymentData(updatedPayment);
    onPaymentChange(updatedPayment);
  };

  const formattedPrice = new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
  }).format(totalPrice);

  return (
    <div className="bg-card rounded-2xl shadow-lg border border-border/50 mb-8 overflow-hidden">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
          <div className="p-3 rounded-full bg-emerald-500/10">
            <CreditCard className="h-6 w-6 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Ödeme Bilgileri
          </h2>
        </div>
        
        {/* Total Price Display */}
        <div className="mb-8 p-6 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/20 dark:to-green-950/20 rounded-2xl border border-emerald-200 dark:border-emerald-800">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Shield className="h-5 w-5 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-800 dark:text-emerald-200">Ödenecek Toplam</span>
            </div>
            <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              {formattedPrice}
            </div>
          </div>
        </div>

        {/* Security Badge */}
        <div className="flex items-center justify-center gap-2 mb-6 p-4 bg-muted/30 rounded-xl border border-border/50">
          <Lock className="h-4 w-4 text-primary" />
          <span className="text-sm text-muted-foreground font-medium">256-bit SSL ile güvenli ödeme</span>
        </div>

        <div className="space-y-6">
          <InputField
            label="Kart Sahibinin Adı"
            name="cardHolderName"
            value={paymentData.cardHolderName}
            onChange={handleChange}
            placeholder="Kart üzerindeki isim"
            required
          />
          
          <InputField
            label="Kart Numarası"
            name="cardNumber"
            value={paymentData.cardNumber}
            onChange={handleChange}
            placeholder="1234 5678 9012 3456"
            maxLength="16"
            required
          />
          
          <div className="grid grid-cols-3 gap-4">
            <InputField
              label="Ay"
              name="expireMonth"
              value={paymentData.expireMonth}
              onChange={handleChange}
              placeholder="MM"
              maxLength="2"
              required
            />
            <InputField
              label="Yıl"
              name="expireYear"
              value={paymentData.expireYear}
              onChange={handleChange}
              placeholder="YYYY"
              maxLength="4"
              required
            />
            <InputField
              label="CVC"
              name="cvc"
              type="password"
              value={paymentData.cvc}
              onChange={handleChange}
              placeholder="123"
              maxLength="3"
              required
            />
          </div>
        </div>

        {/* Payment Security Info */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-xl border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-2 text-blue-800 dark:text-blue-200 text-sm">
            <Shield className="h-4 w-4" />
            <span>Kart bilgileriniz güvenle şifrelenir ve saklanmaz</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestPaymentForm;