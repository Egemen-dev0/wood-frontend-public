import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updatedAddressesfn } from "../../Actions/AddressesActions";
import { useNavigate } from "react-router-dom";
import PrimaryAddress from "../Address/PrimaryAddress";
import AddressCard from "../Address/AddressCard";
import { MapPin, Home, Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Checkbox } from "@/Components/ui/checkbox";
import { Skeleton } from "@/Components/ui/skeleton";

const AddressSelection = () => {
  const dispatch = useDispatch();
  const addressList = useSelector((state) => state.user.addresses);
  const navigate = useNavigate();
  const [useSameForBilling, setUseSameForBilling] = useState(true);
  const [showAllDeliveryAddresses, setShowAllDeliveryAddresses] = useState(false);

  if (!addressList || !Array.isArray(addressList)) {
    return (
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-48" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-48 w-full rounded-2xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  const primaryAddress = addressList.find(addr => addr.primary) || addressList[0];
  const otherAddresses = addressList.filter(addr => addr.id !== primaryAddress?.id);

  const handleSelect = (index, type) => {
    const updatedAddresses = [...addressList];
    const selectedAddress = { ...updatedAddresses[index], [type]: true };
    updatedAddresses.forEach((address, idx) => {
      if (idx !== index) {
        address[type] = false;
      }
    });
    updatedAddresses[index] = selectedAddress;
    dispatch(updatedAddressesfn(updatedAddresses));
  };

  if (addressList.length === 0 || (addressList.length === 1 && addressList[0].contactName === "SSO ALICI")) {
    return (
      <Card className="border-dashed border-2 bg-muted/10">
        <CardContent className="flex flex-col items-center justify-center py-12 gap-4 text-center">
          <MapPin className="h-10 w-10 text-primary/40" />
          <div className="space-y-1">
            <h3 className="font-bold uppercase tracking-widest text-sm">Adres Bulunamadı</h3>
            <p className="text-xs text-muted-foreground">Siparişe devam etmek için bir adres eklemelisiniz.</p>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="uppercase font-black tracking-widest text-[10px] mt-2"
            onClick={() => navigate("/add-address")}
          >
            <Plus className="h-3 w-3 mr-2" /> Adres Ekle
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-full bg-primary/10">
          <MapPin className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-3xl font-black uppercase tracking-tighter italic">Teslimat Adresi</h2>
      </div>

      <div className="flex flex-col gap-6">
        {primaryAddress && (
          <PrimaryAddress
            address={primaryAddress}
            onSelect={() => handleSelect(addressList.indexOf(primaryAddress), "shipping")}
            showAllDeliveryAddresses={showAllDeliveryAddresses}
            onToggleShow={() => setShowAllDeliveryAddresses(!showAllDeliveryAddresses)}
          />
        )}

        {showAllDeliveryAddresses && (
          <div className="grid grid-cols-1 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
            {otherAddresses.map((address) => (
              <AddressCard
                key={address.id}
                address={address}
                onSelect={() => handleSelect(addressList.indexOf(address), "shipping")}
                type="shipping"
                variant="shipping"
              />
            ))}
          </div>
        )}

        {/* Billing Address Toggle */}
        <div className="flex items-center space-x-3 p-6 rounded-2xl border bg-muted/5 group cursor-pointer hover:bg-muted/10 transition-colors" onClick={() => setUseSameForBilling(!useSameForBilling)}>
          <Checkbox 
            id="billing-same" 
            checked={useSameForBilling} 
            onCheckedChange={setUseSameForBilling}
            className="h-5 w-5"
          />
          <label
            htmlFor="billing-same"
            className="text-sm font-bold uppercase tracking-widest cursor-pointer select-none"
          >
            Fatura için aynı adresi kullan
          </label>
        </div>

        {!useSameForBilling && (
          <div className="space-y-6 pt-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-500/10">
                <Home className="h-5 w-5 text-green-500" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tighter italic text-green-600/80">Fatura Adresi</h3>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {addressList.map((address, index) => (
                <AddressCard
                  key={address.id}
                  address={address}
                  onSelect={() => handleSelect(index, "billing")}
                  type="billing"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddressSelection;
