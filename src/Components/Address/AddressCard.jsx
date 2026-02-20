import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Building2, MapPin, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const AddressCard = ({ address, onSelect, type = "shipping", variant = "default" }) => {
  const isSelected = address[type];

  return (
    <Card className={cn(
      "group transition-all duration-300 hover:shadow-xl bg-card border-muted-foreground/10",
      isSelected && "border-primary/50 ring-1 ring-primary/20 bg-muted/5"
    )}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
            <Building2 className="h-4 w-4" />
            <CardTitle className="text-xs font-bold uppercase tracking-[0.2em]">Kayıtlı Adres</CardTitle>
          </div>
          {isSelected && (
            <Badge className="bg-primary/10 text-primary border-primary/20 font-black uppercase text-[8px] tracking-widest">
              <CheckCircle2 className="h-2.5 w-2.5 mr-1" /> Seçili
            </Badge>
          )}
        </div>
        <h3 className="text-lg font-black uppercase tracking-tight mt-2">{address.contactName}</h3>
      </CardHeader>
      
      <CardContent className="space-y-3 pb-4">
        <p className="text-sm font-medium text-muted-foreground leading-relaxed italic">
          {address.address} Mah.
        </p>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <span>{address.city}</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
          <span>{address.country}</span>
        </div>
        <p className="text-[10px] font-mono text-muted-foreground uppercase opacity-60">Posta Kodu: {address.zipcode}</p>
      </CardContent>

      <CardFooter className="pt-2">
        <Button
          variant={isSelected ? "default" : "outline"}
          size="sm"
          className={cn(
            "w-full text-[10px] font-black uppercase tracking-widest gap-2 py-5",
            !isSelected && "hover:bg-primary/5 hover:text-primary hover:border-primary/30"
          )}
          onClick={onSelect}
        >
          <MapPin className="h-3 w-3" />
          {type === "shipping" ? "Teslimat" : "Fatura"} Adresi Yap
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AddressCard;