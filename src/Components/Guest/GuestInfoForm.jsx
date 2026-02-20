import { useState } from "react";
import InputField from "../Payment/FormRelated/InputField";
import { User, Mail, IdCard } from "lucide-react";

const GuestInfoForm = ({ onGuestInfoChange, initialData = {} }) => {
  const [guestInfo, setGuestInfo] = useState({
    email: initialData.email || "",
    name: initialData.name || "",
    surName: initialData.surName || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedInfo = {
      ...guestInfo,
      [name]: value,
    };
    setGuestInfo(updatedInfo);
    onGuestInfoChange(updatedInfo);
  };

  return (
    <div className="bg-card rounded-2xl shadow-lg border border-border/50 mb-8 overflow-hidden">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
          <div className="p-3 rounded-full bg-purple-500/10">
            <User className="h-6 w-6 text-purple-500" />
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Kişisel Bilgiler
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Ad"
            name="name"
            value={guestInfo.name}
            onChange={handleChange}
            placeholder="Adınızı giriniz"
            required
          />
          <InputField
            label="Soyad"
            name="surName"
            value={guestInfo.surName}
            onChange={handleChange}
            placeholder="Soyadınızı giriniz"
            required
          />
          <InputField
            label="E-posta"
            name="email"
            type="email"
            value={guestInfo.email}
            onChange={handleChange}
            placeholder="E-posta adresinizi giriniz"
            required
          />
        </div>
      </div>
    </div>
  );
};

export default GuestInfoForm;