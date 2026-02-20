import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/Components/ui/dialog";
import { Badge } from "@/Components/ui/badge";
import { AspectRatio } from "@/Components/ui/aspect-ratio";
import { ScrollArea } from "@/Components/ui/scroll-area";
import { Button } from "@/Components/ui/button";
import { ShoppingCart, MessageCircle, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import { Helmet } from "react-helmet-async";

export function ProductDetailModal({ product, open, onOpenChange, onAddToCart, onWhatsApp, onInstagram }) {
  const [currentImage, setCurrentImage] = useState("");

  useEffect(() => {
    if (product) {
      setCurrentImage(product.img);
    }
  }, [product, open]);

  if (!product) return null;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.productname,
    "image": [product.img, ...(product.productDetail?.images?.map(i => i.imageUrl) || [])],
    "description": product.description,
    "offers": {
      "@type": "Offer",
      "price": product.price,
      "priceCurrency": "TRY",
      "availability": "https://schema.org/InStock"
    },
    "category": product.category?.categoryName
  };

  const ActionButtons = (
    <div className="flex flex-col gap-4 w-full">
      <Button 
        onClick={() => onAddToCart(product)}
        className="w-full h-14 bg-zinc-950 hover:bg-zinc-900 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-zinc-50 dark:text-zinc-950 gap-3 transition-all font-black uppercase tracking-[0.2em] text-xs shadow-2xl rounded-xl group"
      >
        <ShoppingCart className="w-4 h-4 transition-transform group-hover:-rotate-12" />
        Sepete Ekle
      </Button>

      <div className="grid grid-cols-2 gap-3">
        <Button 
          variant="outline" 
          onClick={() => onWhatsApp(product.productname)}
          className="gap-2 border-green-600/20 hover:bg-green-600/5 text-green-600 h-12 shadow-sm font-bold uppercase text-[10px] tracking-widest rounded-xl"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </Button>
        <Button 
          variant="outline" 
          onClick={onInstagram}
          className="gap-2 border-purple-600/20 hover:bg-purple-600/5 text-purple-600 h-12 shadow-sm font-bold uppercase text-[10px] tracking-widest rounded-xl"
        >
          <Instagram className="w-4 h-4" />
          Instagram
        </Button>
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Helmet>
        {open && (
          <>
            <title>{`${product.productname} | Ahşap Home El Yapımı`}</title>
            <meta name="description" content={`${product.productname}: ${product.description}`} />
            <script type="application/ld+json">
              {JSON.stringify(productSchema)}
            </script>
          </>
        )}
      </Helmet>
      <DialogContent className="max-w-4xl w-[95vw] md:w-full h-[95vh] md:h-auto max-h-[95vh] md:max-h-[90vh] p-0 overflow-hidden border-none shadow-2xl flex flex-col md:flex-row">
        {/* Main Content Area - Single scroll container for mobile, Split for desktop */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">
          <ScrollArea className="flex-1 w-full h-full">
            <div className="flex flex-col md:flex-row min-h-full">
              {/* Left Side: Media Section */}
              <div className="w-full md:w-1/2 bg-muted/30 p-4 md:p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r shrink-0">
                <div className="w-full max-w-[280px] sm:max-w-sm space-y-6">
                  <AspectRatio ratio={1 / 1} className="flex items-center justify-center">
                    <img
                      src={currentImage}
                      alt={product.productname}
                      className="rounded-2xl object-contain w-full h-full drop-shadow-2xl transition-all duration-500"
                    />
                  </AspectRatio>
                  
                  {/* Thumbnail strip */}
                  <div className="flex gap-3 overflow-x-auto py-2 px-1 scrollbar-hide w-full justify-center md:justify-start">
                    <div 
                      onClick={() => setCurrentImage(product.img)}
                      className={cn(
                        "w-14 h-14 md:w-16 md:h-16 rounded-xl p-1 cursor-pointer shrink-0 border-2 transition-all bg-background",
                        currentImage === product.img ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                      )}
                    >
                      <img src={product.img} alt="Main" className="w-full h-full object-contain" />
                    </div>

                    {product.productDetail?.images?.map((imgObj, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => setCurrentImage(imgObj.imageUrl)}
                        className={cn(
                          "w-14 h-14 md:w-16 md:h-16 rounded-xl p-1 cursor-pointer shrink-0 border-2 transition-all bg-background",
                          currentImage === imgObj.imageUrl ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                        )}
                      >
                        <img src={imgObj.imageUrl} alt={`Detail ${idx}`} className="w-full h-full object-contain" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side: Information Section */}
              <div className="w-full md:w-1/2 flex flex-col bg-background">
                <div className="p-6 md:p-8 space-y-8 flex-1">
                  <div className="p-0 space-y-4 text-left">
                    <div className="flex justify-between items-start">
                      <Badge variant="outline" className="font-bold tracking-widest uppercase text-[9px] px-3 py-1 border-primary/20 text-primary">
                        {product.category?.categoryName || "Genel"}
                      </Badge>
                      {product.discountamount > 0 && (
                        <Badge className="bg-red-500 hover:bg-red-600 font-black uppercase text-[9px] tracking-tighter px-3 text-white">
                          %{product.discountamount} İndirim
                        </Badge>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <DialogTitle className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none italic text-left">
                        {product.productname}
                      </DialogTitle>
                      <div className="text-2xl font-light tracking-widest text-primary/80">
                        {product.price} ₺
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-3 text-left">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-2">
                        <span className="h-px w-4 bg-muted-foreground/30" />
                        Açıklama
                      </h4>
                      <p className="text-sm leading-relaxed text-foreground/80 font-medium italic">
                        {product.description}
                      </p>
                    </div>
                    
                    {product.productDetail?.details && (
                      <div className="space-y-3 text-left">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-2">
                          <span className="h-px w-4 bg-muted-foreground/30" />
                          Detaylar
                        </h4>
                        <p className="text-xs leading-relaxed text-muted-foreground whitespace-pre-line bg-muted/30 p-4 rounded-xl border border-muted-foreground/10">
                          {product.productDetail.details}
                        </p>
                      </div>
                    )}

                    {product.productDetail?.video && (
                      <Button variant="secondary" className="w-full text-[10px] font-black uppercase tracking-widest gap-2 bg-zinc-900 text-zinc-50 hover:bg-zinc-800">
                        Ürün Videosunu İzle
                      </Button>
                    )}
                  </div>
                </div>

                {/* Desktop Action Buttons */}
                <div className="hidden md:block p-8 pt-4 border-t bg-muted/5 shrink-0 mt-auto">
                  {ActionButtons}
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Mobile Action Buttons - Sticky at bottom of modal */}
        <div className="md:hidden p-6 pt-4 border-t bg-background/95 backdrop-blur-md space-y-4 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] shrink-0">
          {ActionButtons}
        </div>
      </DialogContent>
    </Dialog>
  );
}
