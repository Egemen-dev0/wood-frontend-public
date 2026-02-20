import React from "react";
import AddressForm from "../UserRegistration/AddressForm";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { MapPin, ArrowLeft } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { useNavigate } from "react-router-dom";

const AddAddress = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto p-6 max-w-2xl min-h-screen py-12">
      <Button 
        variant="ghost" 
        className="mb-6 -ml-4 gap-2 text-muted-foreground hover:text-foreground"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="h-4 w-4" />
        Geri Dön
      </Button>

      <Card className="shadow-2xl border-muted-foreground/10 overflow-hidden">
        <CardHeader className="bg-zinc-900 text-zinc-50 pb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/20">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-xs font-bold uppercase tracking-[0.3em]">Yeni Adres</CardTitle>
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tighter italic">Teslimat Bilgileri</h2>
          <CardDescription className="text-zinc-400 mt-2">
            Siparişlerinizin doğru adrese ulaşması için lütfen bilgileri eksiksiz doldurun.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-8">
          <AddressForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default AddAddress;
