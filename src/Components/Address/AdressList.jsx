import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updatePrimaryAddress } from "../../ApiRelated/address";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Skeleton } from "@/Components/ui/skeleton";
import { Plus, MapPin, CheckCircle2, Home, Building2, Trash2 } from "lucide-react";

const AddressList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const addressList = useSelector((state) => state.user.addresses);

  const primaryAddress = addressList?.find(addr => addr.primary);
  const otherAddresses = addressList?.filter(addr => !addr.primary);

  const handleSetPrimary = async (addressId) => {
    await updatePrimaryAddress(addressId, dispatch);
  };

  if (!addressList) {
    return (
      <div className="container mx-auto p-6 max-w-6xl space-y-8">
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48 w-full rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (addressList.length === 0 || (addressList.length === 1 && addressList[0].contactName === "SSO ALICI")) {
    return (
      <div className="container mx-auto p-6 max-w-2xl min-h-[60vh] flex items-center justify-center">
        <Card className="w-full border-dashed border-2 bg-muted/10">
          <CardContent className="flex flex-col items-center justify-center py-12 gap-6 text-center">
            <div className="p-4 rounded-full bg-primary/5">
              <MapPin className="h-12 w-12 text-primary/40" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold uppercase tracking-widest">Henüz Adres Eklenmemiş</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Siparişlerinizi ulaştırabilmemiz için en az bir teslimat adresi eklemelisiniz.
              </p>
            </div>
            <Button 
              size="lg" 
              className="font-black uppercase tracking-widest text-xs gap-2"
              onClick={() => navigate("/add-address")}
            >
              <Plus className="h-4 w-4" />
              Yeni Adres Ekle
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b">
        <div className="space-y-1">
          <h2 className="text-3xl font-black uppercase tracking-tighter italic flex items-center gap-3">
            <MapPin className="h-8 w-8 text-primary" />
            Adreslerim
          </h2>
          <p className="text-sm text-muted-foreground font-medium">Teslimat adreslerinizi buradan yönetebilirsiniz.</p>
        </div>
        <Button 
          className="font-black uppercase tracking-widest text-xs gap-2 py-6 px-8 shadow-xl hover:shadow-primary/20 transition-all"
          onClick={() => navigate("/add-address")}
        >
          <Plus className="h-4 w-4" />
          Yeni Adres Ekle
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Display Primary Address First */}
        {primaryAddress && (
          <Card 
            key="primary"
            className="relative border-2 border-primary shadow-2xl bg-zinc-900 text-zinc-50 overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4">
              <Badge className="bg-primary text-primary-foreground font-black uppercase text-[9px] tracking-widest">
                <CheckCircle2 className="h-3 w-3 mr-1" /> Birincil
              </Badge>
            </div>
            
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-primary">
                <Home className="h-4 w-4" />
                <CardTitle className="text-xs font-bold uppercase tracking-[0.2em]">Ev / İş</CardTitle>
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight mt-2">{primaryAddress.contactName}</h3>
            </CardHeader>
            
            <CardContent className="space-y-3 pb-6">
              <p className="text-sm font-medium text-zinc-400 leading-relaxed italic">
                {primaryAddress.address} Mah.
              </p>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
                <span>{primaryAddress.city}</span>
                <span className="h-1 w-1 rounded-full bg-zinc-700" />
                <span>{primaryAddress.country}</span>
              </div>
              <p className="text-[10px] font-mono text-zinc-600 uppercase">Posta Kodu: {primaryAddress.zipcode}</p>
            </CardContent>
          </Card>
        )}

        {/* Display Other Addresses */}
        {otherAddresses?.map((address, index) => (
          <Card 
            key={index}
            className="group hover:border-primary/30 transition-all duration-300 hover:shadow-xl bg-card border-muted-foreground/10"
          >
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
                <Building2 className="h-4 w-4" />
                <CardTitle className="text-xs font-bold uppercase tracking-[0.2em]">Kayıtlı Adres</CardTitle>
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight mt-2">{address.contactName}</h3>
            </CardHeader>
            
            <CardContent className="space-y-3">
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
                variant="ghost"
                className="w-full text-[10px] font-black uppercase tracking-widest gap-2 hover:bg-primary/5 hover:text-primary transition-all border border-transparent hover:border-primary/20"
                onClick={() => handleSetPrimary(address.id)}
              >
                Birincil Adres Yap
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AddressList;