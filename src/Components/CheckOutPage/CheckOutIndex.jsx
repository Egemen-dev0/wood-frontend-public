import { useSelector } from "react-redux";
import AddressSelection from "./AddressSelection";
import ProductsInShoppingCart from "./ProductsInShoppingCart";
import FormWrapper from "../Payment/FormRelated/FormWrapper";
import { ShoppingBag, CreditCard, ShieldCheck } from "lucide-react";

const CheckoutIndex = () => {

  const basket = useSelector((state) => state.basket);

  const calculateTotal = () => {
    return basket.cartItems?.reduce(
      (total, item) => total + item.priceAtPurchase * item.quantity,
      0
    ) || 0;
  };

  if (!basket || !basket.cartItems) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10 flex items-center justify-center">
        <div className="bg-card rounded-2xl shadow-xl p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-xl font-bold text-foreground">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10 py-12">
    <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-6 py-3 rounded-full text-sm font-semibold mb-4 shadow-lg">
              <ShoppingBag className="h-5 w-5" />
              <span>Ödeme Sayfası</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              Siparişinizi Tamamlayın
            </h1>
          </div>

          {/* Content */}
          <div className="space-y-8">
      <AddressSelection />
      <ProductsInShoppingCart />
      <FormWrapper totalPrice={calculateTotal()} />
          </div>

          {/* Security Badges */}
          <div className="mt-12 flex flex-col items-center space-y-6">
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-green-500" />
                <span className="text-sm">256-bit SSL Güvenlik</span>
              </div>
              <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-blue-500" />
                <span className="text-sm">Güvenli Ödeme</span>
              </div>
            </div>
            
        <div className="flex items-center space-x-4">
          <img
            src="picture.png"
                alt="Payment Security"
                className="h-8 object-contain opacity-70"
          />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutIndex;
