import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Home, CheckCircle2, ChevronDown, ChevronUp, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const PrimaryAddress = ({ address, onSelect, showAllDeliveryAddresses, onToggleShow }) => {
  return (
    <Card className="relative border-2 border-primary shadow-2xl bg-zinc-900 text-zinc-50 overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 flex gap-2">
        {address.shipping && (
          <Badge className="bg-primary text-primary-foreground font-black uppercase text-[9px] tracking-widest">
            <CheckCircle2 className="h-3 w-3 mr-1" /> Seçili
          </Badge>
        )}
      </div>
      
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2 text-primary">
          <Home className="h-4 w-4" />
          <CardTitle className="text-xs font-bold uppercase tracking-[0.2em]">Birincil Adres</CardTitle>
        </div>
        <h3 className="text-xl font-black uppercase tracking-tight mt-2">{address.contactName}</h3>
      </CardHeader>
      
      <CardContent className="space-y-3 pb-4">
        <p className="text-sm font-medium text-zinc-400 leading-relaxed italic">
          {address.address} Mah.
        </p>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
          <span>{address.city}</span>
          <span className="h-1 w-1 rounded-full bg-zinc-700" />
          <span>{address.country}</span>
        </div>
        <p className="text-[10px] font-mono text-zinc-600 uppercase">Posta Kodu: {address.zipcode}</p>
      </CardContent>

      <CardFooter className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button
          className={cn(
            "w-full sm:w-auto font-black uppercase tracking-widest text-[10px] gap-2 py-5",
            address.shipping ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
          )}
          onClick={onSelect}
        >
          <MapPin className="h-3 w-3" />
          {address.shipping ? "Seçili Teslimat Adresi" : "Bu Adresi Seç"}
        </Button>
        
        <Button
          variant="ghost"
          className="w-full sm:w-auto text-[10px] font-bold uppercase tracking-widest gap-2 text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800"
          onClick={onToggleShow}
        >
          {showAllDeliveryAddresses ? (
            <><ChevronUp className="h-3 w-3" /> Adresleri Gizle</>
          ) : (
            <><ChevronDown className="h-3 w-3" /> Diğer Adresleri Göster</>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PrimaryAddress;