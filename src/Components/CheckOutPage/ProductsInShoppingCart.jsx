import React, { useState } from "react";
import { Trash2, Plus, Minus, ShoppingCart, CheckCircle2, Package } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { updateQuantity2BackendAction } from "../../Actions/BasketActions";
import { Button } from "@/Components/ui/button";
import { ScrollArea } from "@/Components/ui/scroll-area";
import { Separator } from "@/Components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/Components/ui/alert";

const ProductsInShoppingCart = () => {
  const cartItems = useSelector((state) => state.basket.cartItems);
  const dispatch = useDispatch();
  const [notification, setNotification] = useState(null);

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const updateQuantity = (productId, change) => {
    const updatedItem = cartItems.find((item) => item.productId === productId);
    
    if (updatedItem) {
      const newQuantity = updatedItem.quantity + change;
      let finalQuantity = newQuantity;
      let message = "";

      if (newQuantity <= 0 || change === 0) {
        finalQuantity = 0;
        message = `${updatedItem.productname} sepetten kaldırıldı.`;
      } else if (change > 0) {
        message = `${updatedItem.productname} adedi artırıldı.`;
      } else {
        message = `${updatedItem.productname} adedi azaltıldı.`;
      }

      const updatedItemWithNewQuantity = { ...updatedItem, quantity: finalQuantity };
      dispatch(updateQuantity2BackendAction(updatedItemWithNewQuantity));
      showNotification(message);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.priceAtPurchase * item.quantity,
      0
    );
  };

  if (!Array.isArray(cartItems)) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
        <Package className="h-12 w-12 mb-4 opacity-20" />
        <p>Sepet verileri yüklenemedi.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background relative">
      {/* Floating Notification */}
      {notification && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[100] w-full max-w-[90%] animate-in fade-in zoom-in duration-300">
          <Alert className="bg-zinc-900 text-zinc-50 border-none shadow-2xl">
            <CheckCircle2 className="h-4 w-4 text-green-400" />
            <AlertTitle className="font-bold uppercase tracking-widest text-[10px]">Sepet Güncellendi</AlertTitle>
            <AlertDescription className="text-xs font-medium opacity-90">
              {notification}
            </AlertDescription>
          </Alert>
        </div>
      )}

      <div className="p-6 pb-2">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-full bg-primary/10">
            <ShoppingCart className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-black uppercase tracking-tighter italic">Sepetim</h2>
        </div>
        <Separator className="bg-border/50" />
      </div>
      
      <ScrollArea className="flex-1 px-6 h-[400px]">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 mb-6 rounded-full bg-muted/30 flex items-center justify-center">
              <ShoppingCart className="w-10 h-10 text-muted-foreground opacity-40" />
            </div>
            <p className="text-foreground font-bold uppercase tracking-widest text-sm">Sepetiniz Boş</p>
            <p className="text-muted-foreground text-xs mt-2 max-w-[200px]">Ürün eklemek için alışverişe başlayın.</p>
          </div>
        ) : (
          <div className="space-y-6 py-4">
            {cartItems.map((item) => (
              <div key={item.productId} className="flex items-center gap-4 group">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border bg-muted/20">
                  <img
                    src={item.img}
                    alt={item.productname}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                
                <div className="flex flex-1 flex-col min-w-0">
                  <span className="text-sm font-black uppercase tracking-tight truncate">
                    {item.productname}
                  </span>
                  <span className="text-xs font-light tracking-widest text-primary mt-1">
                    {item.priceAtPurchase.toFixed(2)} ₺
                  </span>
                  
                  <div className="flex items-center gap-1 mt-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 rounded-md border-muted-foreground/20"
                      onClick={() => updateQuantity(item.productId, -1)}
                    >
                      <Minus size={12} />
                    </Button>
                    
                    <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                    
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 rounded-md border-muted-foreground/20"
                      onClick={() => updateQuantity(item.productId, 1)}
                    >
                      <Plus size={12} />
                    </Button>
                    
                    <Separator orientation="vertical" className="h-4 mx-2" />
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/5"
                      onClick={() => updateQuantity(item.productId, 0)}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
      
      {cartItems.length > 0 && (
        <div className="p-6 pt-2 space-y-4">
          <Separator className="bg-border/50" />
          <div className="flex justify-between items-end">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Ara Toplam</span>
            <span className="text-2xl font-black tracking-tighter">
              {calculateTotal().toFixed(2)} ₺
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsInShoppingCart;
