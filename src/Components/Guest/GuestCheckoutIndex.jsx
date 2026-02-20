import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import GuestInfoForm from "./GuestInfoForm";
import GuestAddressForm from "./GuestAddressForm";
import GuestPaymentForm from "./GuestPaymentForm";
import ProductsInShoppingCart from "../CheckOutPage/ProductsInShoppingCart";
import { initiateGuestCheckout } from "../../ApiRelated/initiateGuestCheckout";
import { getGuestCart, updateGuestCartQuantity, clearGuestCart } from "../../Util/guestCartUtil";
import { ShoppingBag, Plus, Minus, Trash2, CheckCircle, CreditCard, ShieldCheck, AlertCircle } from "lucide-react";
import Agreement from "../Payment/FormRelated/Agreement";
import { Alert, AlertDescription, AlertTitle } from "@/Components/ui/alert";

const GuestCheckoutIndex = () => {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.user.username);
  
  const [guestCartItems, setGuestCartItems] = useState([]);
  const [guestInfo, setGuestInfo] = useState({});
  const [shippingAddress, setShippingAddress] = useState({});
  const [billingAddress, setBillingAddress] = useState({});
  const [paymentData, setPaymentData] = useState({});
  const [useSameForBilling, setUseSameForBilling] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const [error, setError] = useState(null);


  useEffect(() => {
    const cart = getGuestCart();
    setGuestCartItems(cart);
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/checkout");
    }
  }, [isLoggedIn, navigate]);

  const calculateTotal = () => {
    return guestCartItems.reduce(
      (total, item) => total + item.priceAtPurchase * item.quantity,
      0
    );
  };

  const updateQuantity = (productId, change) => {
    const updatedItem = guestCartItems.find((item) => item.productId === productId);
    
    if (updatedItem) {
      const newQuantity = updatedItem.quantity + change;
      
      if (newQuantity <= 0 || change === 0) {
        
        const updatedCart = updateGuestCartQuantity(productId, 0);
        setGuestCartItems(updatedCart);
      } else {
      
        const updatedCart = updateGuestCartQuantity(productId, newQuantity);
        setGuestCartItems(updatedCart);
      }
    }
  };

  const handleGuestInfoChange = (info) => {
    setGuestInfo(info);
  };

  const handleAddressChange = (address, type) => {
    if (type === "shipping") {
      setShippingAddress(address);
      if (useSameForBilling) {
        setBillingAddress(address);
      }
    } else {
      setBillingAddress(address);
    }
  };

  const handlePaymentChange = (payment) => {
    setPaymentData(payment);
  };

  const handleUseSameBillingChange = () => {
    const newUseSame = !useSameForBilling;
    setUseSameForBilling(newUseSame);
    if (newUseSame) {
      setBillingAddress(shippingAddress);
    }
  };

  const validateForm = () => {
    setError(null);
    const requiredGuestFields = {
      email: 'E-posta',
      name: 'Ad',
      surName: 'Soyad'
    };
    
    const requiredAddressFields = {
      neighborhood: 'Mahalle',
      street: 'Sokak/Cadde',
      city: 'Şehir',
      zipcode: 'Posta Kodu',
      contactName: 'Alıcı Adı',
      country: 'Ülke'
    };

    const requiredPaymentFields = {
      cardHolderName: 'Kart Sahibi',
      cardNumber: 'Kart Numarası',
      expireMonth: 'Ay',
      expireYear: 'Yıl',
      cvc: 'CVC'
    };

    for (const [key, label] of Object.entries(requiredGuestFields)) {
      if (!guestInfo[key]) {
        setError(`Lütfen iletişim bilgilerindeki ${label} alanını doldurunuz.`);
        return false;
      }
    }

    for (const [key, label] of Object.entries(requiredAddressFields)) {
      if (!shippingAddress[key]) {
        setError(`Lütfen teslimat adresindeki ${label} alanını doldurunuz.`);
        return false;
      }
    }

    if (!useSameForBilling) {
      for (const [key, label] of Object.entries(requiredAddressFields)) {
        if (!billingAddress[key]) {
          setError(`Lütfen fatura adresindeki ${label} alanını doldurunuz.`);
          return false;
        }
      }
    }

    for (const [key, label] of Object.entries(requiredPaymentFields)) {
      if (!paymentData[key]) {
        setError(`Lütfen ödeme bilgilerindeki ${label} alanını doldurunuz.`);
        return false;
      }
    }

    if (!isAgreed) {
      setError("Lütfen mesafeli satış sözleşmesini onaylayınız.");
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const totalPrice = calculateTotal();
      
      const basketItems = guestCartItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        priceAtPurchase: item.priceAtPurchase
      }));

      const guestCheckoutRequest = {
        guestInfo: {
          ...guestInfo,
          shippingAddress: shippingAddress,
          billingAddress: useSameForBilling ? shippingAddress : billingAddress
        },
        basketItems: basketItems,
        paymentRequest: {
          price: totalPrice.toString(),
          paymentCard: {
            cardHolderName: paymentData.cardHolderName,
            cardNumber: paymentData.cardNumber,
            expireMonth: paymentData.expireMonth,
            expireYear: paymentData.expireYear,
            cvc: paymentData.cvc
          }
        }
      };

      const result = await initiateGuestCheckout(guestCheckoutRequest);
      
      if (result.paymentHtml) {
        localStorage.setItem('guest_3ds_content', result.paymentHtml);
        localStorage.setItem('is_guest_checkout', 'true');
        clearGuestCart();
        navigate('/3d-secure');
      } else {
        clearGuestCart();
        if (result.orderDetails) {
          localStorage.setItem('guest_order_details', JSON.stringify(result.orderDetails));
        }
        navigate("/thank-you");
      }
      
    } catch (error) {
      console.error("Guest checkout failed:", error);
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          "Sipariş oluşturulurken bir hata oluştu. Lütfen tekrar deneyiniz.";
      setError(errorMessage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!guestCartItems || guestCartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10 flex items-center justify-center p-4 font-sans">
        <div className="bg-card rounded-2xl shadow-xl p-12 text-center max-w-md w-full border border-border/50">
          <div className="w-24 h-24 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-black uppercase tracking-tighter italic text-foreground mb-4">Sepetiniz Boş</h2>
          <p className="text-muted-foreground text-sm mb-8 font-medium">Alışverişe devam etmek için ürünleri sepetinize ekleyin.</p>
          <button 
            className="btn-primary-gradient w-full inline-flex items-center justify-center h-12 px-8 text-xs font-black uppercase tracking-widest transition-all duration-300 transform hover:scale-105"
            onClick={() => navigate("/")}
          >
            Alışverişe Devam Et
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10 py-12 font-sans">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-zinc-900 text-zinc-50 px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 shadow-lg border border-zinc-800">
              <ShoppingBag className="h-4 w-4 text-primary" />
              <span>Misafir Ödeme Sistemi</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent uppercase tracking-tighter italic">
              Siparişi Tamamla
            </h1>
          </div>

          {error && (
            <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
              <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 shadow-xl">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle className="font-bold uppercase tracking-widest text-[10px]">Hata</AlertTitle>
                <AlertDescription className="text-xs font-medium">
                  {error}
                </AlertDescription>
              </Alert>
            </div>
          )}
          
          <div className="space-y-8">
            {/* Cart Section */}
            <div className="bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
                  <div className="p-2.5 rounded-full bg-primary/10">
                    <ShoppingBag className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-black uppercase tracking-tighter italic">Sepet Özeti</h2>
                </div>
                
                <div className="space-y-4">
                  {guestCartItems.map((item) => (
                    <div key={item.productId} className="group flex items-center gap-4 p-4 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-200 hover:shadow-md bg-background/50">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-muted/20">
                        <img
                          src={item.img}
                          alt={item.productname}
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      
                      <div className="flex-grow min-w-0">
                        <h3 className="text-sm font-black uppercase tracking-tight truncate">{item.productname}</h3>
                        <p className="text-primary text-xs font-bold tracking-widest mt-1">₺{item.priceAtPurchase.toFixed(2)}</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button
                          className="p-1.5 rounded-md border border-border hover:border-primary/30 hover:bg-accent transition-colors"
                          onClick={() => updateQuantity(item.productId, -1)}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        
                        <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                        
                        <button
                          className="p-1.5 rounded-md border border-border hover:border-primary/30 hover:bg-accent transition-colors"
                          onClick={() => updateQuantity(item.productId, 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        
                        <button
                          className="ml-2 p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                          onClick={() => updateQuantity(item.productId, 0)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex justify-between items-end mt-6 pt-6 border-t">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Genel Toplam</span>
                    <span className="text-3xl font-black tracking-tighter">
                      {calculateTotal().toFixed(2)} ₺
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <GuestInfoForm onGuestInfoChange={handleGuestInfoChange} />
            
            <GuestAddressForm 
              type="shipping"
              onAddressChange={handleAddressChange}
            />
            
            <div className="flex items-center space-x-3 p-6 rounded-2xl border bg-muted/5 group cursor-pointer hover:bg-muted/10 transition-colors" onClick={handleUseSameBillingChange}>
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900"
                checked={useSameForBilling}
                onChange={() => {}} // Controlled by div click
              />
              <label className="text-sm font-bold uppercase tracking-widest cursor-pointer select-none">
                Fatura adresi için aynı adresi kullan
              </label>
            </div>
            
            {!useSameForBilling && (
              <GuestAddressForm 
                type="billing"
                onAddressChange={handleAddressChange}
              />
            )}
            
            <GuestPaymentForm 
              totalPrice={calculateTotal()}
              onPaymentChange={handlePaymentChange}
            />

            <Agreement onAgreementChange={setIsAgreed} />
            
            <div className="text-center mt-12">
              <button
                className={`btn-primary-gradient w-full md:w-auto min-w-[300px] inline-flex items-center justify-center h-16 px-12 text-sm font-black uppercase tracking-[0.2em] shadow-2xl transition-all duration-300 transform hover:scale-105 ${
                  isSubmitting || !isAgreed ? 'opacity-50 cursor-not-allowed grayscale' : ''
                }`}
                onClick={handleSubmit}
                disabled={isSubmitting || !isAgreed}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Sipariş Hazırlanıyor...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-5 w-5 mr-3" />
                    Siparişi Onayla
                  </>
                )}
              </button>
              {!isAgreed && !isSubmitting && (
                <p className="mt-4 text-[10px] font-bold text-destructive uppercase tracking-widest animate-pulse">
                  Devam etmek için sözleşmeyi onaylayınız
                </p>
              )}
            </div>
            
            <div className="mt-16 flex flex-col items-center space-y-8">
              <div className="flex items-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-green-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">256-bit SSL Güvenlik</span>
                </div>
                <div className="w-1.5 h-1.5 bg-border rounded-full" />
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-blue-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Güvenli Ödeme</span>
                </div>
              </div>
              
              <img
                src="https://merzifondokumaproj.s3.eu-central-1.amazonaws.com/eComRelated/icons/logo_band_colored%402x.png"
                alt="Payment Security"
                className="h-8 object-contain opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestCheckoutIndex;