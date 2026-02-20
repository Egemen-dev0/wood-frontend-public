import React, { useState } from "react";
import { Button } from "@/Components/ui/button";
import { MessageCircle, Instagram, ShoppingCart, Eye, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useProducts } from "../../Util/CustomHooks/ProductCustomHook";
import { useDispatch, useSelector } from "react-redux";
import { addProdToCartAction } from "../../Actions/BasketActions";
import { addToGuestCart } from "../../Util/guestCartUtil";
import { ProductDetailModal } from "./ProductDetailModal";
import { Alert, AlertDescription, AlertTitle } from "@/Components/ui/alert";
import { Skeleton } from "@/Components/ui/skeleton";
import { Helmet } from "react-helmet-async";

const CONTACT_PHONE = "9000000000"; 
const INSTAGRAM_USERNAME = "myshop";

export function ProductShowcase() {
  const { products, isLoading } = useProducts();
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.user.username);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cartNotification, setCartNotification] = useState(null);

  const handleAddToCart = (product) => {
    if (isLoggedIn) {
    
      dispatch(addProdToCartAction(product.id, 1));
      showNotification(`${product.productname} sepete eklendi!`);
    } else {
    
      addToGuestCart(product, 1);
      showNotification(`${product.productname} sepete eklendi! Misafir olarak devam edebilirsiniz.`);
    }
  };

  const showNotification = (message) => {
    setCartNotification(message);
    setTimeout(() => setCartNotification(null), 3000);
  };

  const handleInspect = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const openWhatsApp = (productName) => {
    const message = encodeURIComponent(`Merhaba, ${productName} hakkında bilgi almak istiyorum.`);
    window.open(`https://wa.me/${CONTACT_PHONE}?text=${message}`, "_blank");
  };

  const openInstagram = () => {
    window.open(`https://ig.me/m/${INSTAGRAM_USERNAME}`, "_blank");
  };

  if (isLoading) {
    return (
      <div className="w-full py-16 px-4 md:px-8 space-y-32">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col lg:flex-row gap-12 items-center">
            <Skeleton className="w-full lg:w-[70%] aspect-video rounded-3xl" />
            <div className="w-full lg:w-[25%] space-y-6">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-10 w-1/2" />
              <Skeleton className="h-14 w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return null;
  }

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": products.map((product, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://mydomain.com/#product-${product.id}`,
      "name": product.productname,
      "image": product.img
    }))
  };

  return (
    <section className="w-full py-16 px-4 md:px-8 space-y-32 overflow-x-hidden font-sans relative">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(itemListSchema)}
        </script>
      </Helmet>

      {/* Floating Cart Notification */}
      {cartNotification && (
        <div className="fixed bottom-8 right-8 z-[100] w-full max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
          <Alert className="bg-zinc-900 text-zinc-50 border-none shadow-2xl">
            <CheckCircle2 className="h-4 w-4 text-green-400" />
            <AlertTitle className="font-bold uppercase tracking-widest text-[15px]">Sepet Güncellendi</AlertTitle>
            <AlertDescription className="text-xs font-medium opacity-90">
              {cartNotification}
            </AlertDescription>
          </Alert>
        </div>
      )}

      {products.map((product, index) => (
        <article 
          key={product.id} 
          id={`product-${product.id}`}
          className={cn(
            "flex flex-col gap-12 items-center justify-between",
            index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
          )}
        >
          {/* Image Section - The Star */}
          <div className="w-full lg:w-[70%] flex justify-center">
            <div 
              onClick={() => handleInspect(product)}
              className="relative aspect-video w-full max-w-5xl transition-transform duration-700 ease-in-out hover:scale-105 cursor-pointer group"
            >
              <img 
                src={product.img} 
                alt={`${product.productname} - El Yapımı Ahşap Tasarım Ahşap Home`} 
                loading="lazy"
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl flex items-center justify-center">
                 <Button variant="secondary" className="bg-white/80 backdrop-blur-sm border-none shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500 font-bold uppercase tracking-widest text-[10px]">
                    Hızlı Bakış
                 </Button>
              </div>
            </div>
          </div>

          {/* Content Section - Supportive Role */}
          <div className="w-full lg:w-[25%] space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter text-foreground leading-tight uppercase">
                {product.productname}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto lg:mx-0 line-clamp-4">
                {product.description || "Ürün detayları hazırlanıyor."}
              </p>
              <div className="text-3xl font-light tracking-widest text-foreground/80 pt-2">
                {product.price} ₺
              </div>
            </div>
            
            <div className="flex flex-col gap-4 pt-4">
              <Button 
                onClick={() => handleAddToCart(product)}
                className="w-full py-6 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-zinc-50 dark:text-zinc-950 gap-3 transition-all shadow-xl group"
              >
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm uppercase font-black tracking-widest">Sepete Ekle</span>
              </Button>

              <Button 
                variant="outline" 
                onClick={() => handleInspect(product)}
                className="w-full gap-2 border-foreground/10 hover:bg-foreground/5 py-5"
              >
                <Eye className="w-4 h-4" />
                <span className="text-xs uppercase font-bold tracking-widest">İncele</span>
              </Button>

              <div className="relative flex items-center gap-2 py-2">
                <div className="h-[1px] flex-1 bg-border" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground whitespace-nowrap">
                  Diğer Sipariş Kanalları
                </span>
                <div className="h-[1px] flex-1 bg-border" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button 
                  onClick={() => openWhatsApp(product.productname)}
                  className="bg-green-600 hover:bg-green-700 text-white gap-2 transition-all h-12 group overflow-hidden"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span className="text-[14px] uppercase font-bold tracking-tighter truncate">
                    <span className="group-hover:hidden italic lowercase font-medium">WhatsApp</span>
                    <span className="hidden italic lowercase font-medium group-hover:inline">Sipariş Ver</span>
                  </span>
                </Button>
                
                <Button 
                  onClick={openInstagram}
                  className="bg-gradient-to-tr from-yellow-500 via-purple-500 to-pink-500 hover:opacity-90 text-white gap-2 transition-all border-none h-12 group overflow-hidden"
                >
                  <Instagram className="w-4 h-4 shrink-0" />
                  <span className="text-[14px] uppercase font-bold tracking-tighter truncate">
                    <span className="group-hover:hidden italic lowercase font-medium">Instagram</span>
                    <span className="hidden italic lowercase font-medium group-hover:inline">Sipariş Ver</span>
                  </span>
                </Button>
              </div>
            </div>

          </div>
        </article>
      ))}

      <ProductDetailModal 
        product={selectedProduct} 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen}
        onAddToCart={handleAddToCart}
        onWhatsApp={openWhatsApp}
        onInstagram={openInstagram}
      />
    </section>
  );
}
