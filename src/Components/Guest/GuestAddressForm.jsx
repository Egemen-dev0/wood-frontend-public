import { useState } from "react";
import InputField from "../Payment/FormRelated/InputField";
import { MapPin, Home } from "lucide-react";

const GuestAddressForm = ({ onAddressChange, type = "shipping", initialAddress = {} }) => {
  const [addressData, setAddressData] = useState({
    neighborhood: initialAddress.neighborhood || "",
    street: initialAddress.street || "",
    buildingNo: initialAddress.buildingNo || "",
    flat: initialAddress.flat || "",
    city: initialAddress.city || "",
    zipcode: initialAddress.zipcode || "",
    contactName: initialAddress.contactName || "",
    country: initialAddress.country || "Turkey",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedAddress = {
      ...addressData,
      [name]: value,
    };
    setAddressData(updatedAddress);
    onAddressChange(updatedAddress, type);
  };

  const title = type === "shipping" ? "Teslimat Adresi" : "Fatura Adresi";

  return (
    <div className="bg-card rounded-2xl shadow-lg border border-border/50 mb-8 overflow-hidden">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
          <div className={`p-3 rounded-full ${type === "shipping" ? "bg-blue-500/10" : "bg-green-500/10"}`}>
            {type === "shipping" ? (
              <MapPin className={`h-6 w-6 ${type === "shipping" ? "text-blue-500" : "text-green-500"}`} />
            ) : (
              <Home className="h-6 w-6 text-green-500" />
            )}
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            {title}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <InputField
              label="Alıcı Adı Soyadı"
              name="contactName"
              value={addressData.contactName}
              onChange={handleChange}
              placeholder="Teslim alacak kişinin adını ve soyadını giriniz"
              required
            />
          </div>
          <InputField
            label="Mahalle"
            name="neighborhood"
            value={addressData.neighborhood}
            onChange={handleChange}
            placeholder="Mahalle giriniz"
            required
          />
          <InputField
            label="Sokak"
            name="street"
            value={addressData.street}
            onChange={handleChange}
            placeholder="Sokak giriniz"
            required
          />
          <InputField
            label="Bina No"
            name="buildingNo"
            value={addressData.buildingNo}
            onChange={handleChange}
            placeholder="Bina no giriniz"
            required
          />
          <InputField
            label="Daire"
            name="flat"
            value={addressData.flat}
            onChange={handleChange}
            placeholder="Daire no giriniz"
          />
          <InputField
            label="Şehir"
            name="city"
            value={addressData.city}
            onChange={handleChange}
            placeholder="Şehir giriniz"
            required
          />
          <InputField
            label="Posta Kodu"
            name="zipcode"
            value={addressData.zipcode}
            onChange={handleChange}
            placeholder="Posta kodu giriniz"
            required
          />
        
        </div>
      </div>
    </div>
  );
};

export default GuestAddressForm;