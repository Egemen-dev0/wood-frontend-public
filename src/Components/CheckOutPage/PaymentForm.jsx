import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { init3DOrderAction } from "../../Actions/OrderActions";
import { useNavigate } from "react-router-dom";
import { CreditCard, Lock, Shield, CheckCircle } from "lucide-react";

const PaymentForm = ({ totalPrice }) => {
  const dispatch = useDispatch();
  const billingAddress = useSelector((state) => state.user.addresses[0]);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    cardholderName: "",
    price: totalPrice.toFixed(2),
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    cvc: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const paymentDetails = {
      price: formData.price,
      paymentCard: {
        cardHolderName: formData.cardholderName,
        cardNumber: formData.cardNumber,
        expireMonth: formData.expiryMonth,
        expireYear: formData.expiryYear,
        cvc: formData.cvc,
      },
      billingAddress: billingAddress,
    };

    dispatch(init3DOrderAction(paymentDetails));
    navigate("/3d-secure");
  };

  useEffect(() => {
    setFormData((prevState) => ({ ...prevState, price: totalPrice }));
  }, [totalPrice]);

  const formattedPrice = new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
  }).format(formData.price);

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

        <form onSubmit={handleSubmit} className="space-y-6">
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

          {/* Form Fields */}
          <div className="space-y-6">
            <div>
              <label htmlFor="cardholderName" className="block text-sm font-semibold text-foreground mb-2">
                Kart Sahibinin Adı
        </label>
        <input
          type="text"
          name="cardholderName"
          value={formData.cardholderName}
          onChange={handleChange}
          required
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                placeholder="Kart üzerindeki isim"
        />
      </div>

            <div>
              <label htmlFor="cardNumber" className="block text-sm font-semibold text-foreground mb-2">
                Kart Numarası
        </label>
        <input
          type="text"
          name="cardNumber"
          value={formData.cardNumber}
          onChange={handleChange}
          maxLength="16"
          required
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                placeholder="1234 5678 9012 3456"
        />
      </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label htmlFor="expiryMonth" className="block text-sm font-semibold text-foreground mb-2">
                  Ay
        </label>
          <input
            type="text"
            name="expiryMonth"
            value={formData.expiryMonth}
            onChange={handleChange}
                  placeholder="MM"
            maxLength="2"
            required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
          />
              </div>
              <div>
                <label htmlFor="expiryYear" className="block text-sm font-semibold text-foreground mb-2">
                  Yıl
                </label>
          <input
            type="text"
            name="expiryYear"
            value={formData.expiryYear}
            onChange={handleChange}
                  placeholder="YY"
            maxLength="2"
            required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
          />
        </div>
              <div>
                <label htmlFor="cvc" className="block text-sm font-semibold text-foreground mb-2">
          CVC
        </label>
        <input
          type="password"
          name="cvc"
          value={formData.cvc}
          onChange={handleChange}
          maxLength="3"
          required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  placeholder="123"
        />
              </div>
            </div>
      </div>

      {/* Submit Button */}
          <div className="mt-8">
      <button
        type="submit"
              className="btn-primary-gradient w-full inline-flex items-center justify-center h-14 px-8 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
      >
              <CheckCircle className="h-6 w-6 mr-2" />
              Ödemeyi Tamamla
      </button>
          </div>

          {/* Payment Security Info */}
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-2 text-blue-800 dark:text-blue-200 text-sm">
              <Shield className="h-4 w-4" />
              <span>Kart bilgileriniz güvenle şifrelenir ve saklanmaz</span>
            </div>
          </div>
    </form>
      </div>
    </div>
  );
};

export default PaymentForm;
