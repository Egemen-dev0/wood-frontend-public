import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { updateAddressOfSso } from "../../ApiRelated/address";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Button } from "@/Components/ui/button";

const AddressForm = ({ initialAddress = {}, onAddressChange, userName = "" }) => {
  const [addressData, setAddressData] = useState({
    neighborhood: initialAddress.neighborhood || "",
    street: initialAddress.street || "",
    buildingNo: initialAddress.buildingNo || "",
    flat: initialAddress.flat || "",
    city: initialAddress.city || "",
    zipcode: initialAddress.zipcode || "",
    contactName: initialAddress.contactName || userName,
    country: initialAddress.country || "Turkey",
  });
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Sync contactName with userName as the user types in the registry form
  useEffect(() => {
    if (!addressData.contactName || addressData.contactName === "") {
      const updated = { ...addressData, contactName: userName };
      setAddressData(updated);
      if (onAddressChange) onAddressChange(updated);
    }
  }, [userName]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedAddress = {
      ...addressData,
      [name]: value,
    };

    setAddressData(updatedAddress);

    if (onAddressChange) {
      onAddressChange(updatedAddress);
    }
  };


  const saveAdress = () => {
    const addressRegistryBody = {
      neighborhood: addressData.neighborhood,
      street: addressData.street,
      buildingNo: addressData.buildingNo,
      flat: addressData.flat,
      city: addressData.city,
      zipcode: addressData.zipcode,
      contactName: addressData.contactName,
      country: addressData.country,
    }

    updateAddressOfSso(addressRegistryBody, dispatch);

    navigate("/checkout");

  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <div className="h-6 w-1 bg-primary rounded-full" />
        <h3 className="text-lg font-semibold">Adres Detayları</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="neighborhood">Mahalle</Label>
          <Input
            id="neighborhood"
            name="neighborhood"
            value={addressData.neighborhood}
            onChange={handleChange}
            placeholder="Mahalle giriniz"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="street">Sokak</Label>
          <Input
            id="street"
            name="street"
            value={addressData.street}
            onChange={handleChange}
            placeholder="Sokak giriniz"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="buildingNo">Bina No</Label>
          <Input
            id="buildingNo"
            name="buildingNo"
            value={addressData.buildingNo}
            onChange={handleChange}
            placeholder="Bina no"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="flat">Daire</Label>
          <Input
            id="flat"
            name="flat"
            value={addressData.flat}
            onChange={handleChange}
            placeholder="Daire no"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">Şehir</Label>
          <Input
            id="city"
            name="city"
            value={addressData.city}
            onChange={handleChange}
            placeholder="Şehir giriniz"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="zipcode">Posta Kodu</Label>
          <Input
            id="zipcode"
            name="zipcode"
            value={addressData.zipcode}
            onChange={handleChange}
            placeholder="Posta kodu"
          />
        </div>
      </div>

      {location.pathname === "/add-address" && (
        <Button
          className="w-full mt-4"
          onClick={saveAdress}
        >
          Adresi Kaydet
        </Button>
      )}
    </div>
  );
};

export default AddressForm;
