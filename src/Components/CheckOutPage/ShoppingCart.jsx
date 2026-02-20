import React from "react";
import ProductsInShoppingCart from "./ProductsInShoppingCart";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/Components/ui/button";

const ShoppingCart = ({ setIsCheckout }) => {
  const navigate = useNavigate();

  const handleCheckOut = () => {
    setIsCheckout(false);
    navigate("/checkout");
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="flex-1 overflow-hidden">
        <ProductsInShoppingCart />
      </div>
      
      <div className="p-6 border-t bg-muted/5">
        <Button 
          onClick={handleCheckOut} 
          className="w-full h-14 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-zinc-50 dark:text-zinc-950 gap-3 transition-all shadow-xl group rounded-xl"
        >
          <ShoppingBag className="h-5 w-5 transition-transform group-hover:-rotate-12" />
          <span className="text-sm font-black uppercase tracking-widest">Ödeme Yap</span>
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
};

export default ShoppingCart;
