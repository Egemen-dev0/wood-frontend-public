import { useDispatch, useSelector } from "react-redux";
import { updatedAddressesfn } from "../../Actions/AddressesActions";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import PrimaryAddress from "../Address/PrimaryAddress";
import AddressCard from "../Address/AddressCard";
import EmptyAddressState from "../Address/EmptyAddressState";
import { MapPin, Home } from "lucide-react";

const UserAddresses = () => {
  const dispatch = useDispatch();
  const addressList = useSelector((state) => state.user.addresses);
  const navigate = useNavigate();
  const [useSameForBilling, setUseSameForBilling] = useState(true);
  const [showAllDeliveryAddresses, setShowAllDeliveryAddresses] = useState(false);

  const primaryAddress = addressList?.find(addr => addr.primary) || addressList?.[0];
  const otherAddresses = addressList?.filter(addr => !addr.primary);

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

  if (!addressList || addressList.length === 0) {
    return <EmptyAddressState loading={true} />;
  }

  if (addressList.length === 1 && addressList[0].contactName === "SSO ALICI") {
    return <EmptyAddressState onClick={() => navigate("/add-address")} />;
  }

  return (
    <div className="bg-card rounded-2xl shadow-lg border border-border/50 mb-8 overflow-hidden">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
          <div className="p-3 rounded-full bg-blue-500/10">
            <MapPin className="h-6 w-6 text-blue-500" />
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Teslimat Adresi
          </h2>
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
        <div className="flex flex-col gap-4">
          {otherAddresses.map((address, index) => (
            <AddressCard
              key={index}
              address={address}
              onSelect={() => handleSelect(addressList.indexOf(address), "shipping")}
              type="shipping"
              variant="shipping"
            />
          ))}
        </div>
      )}

          {/* Billing Address Checkbox */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-6 mt-6">
            <div className="flex items-center gap-3">
        <input
          type="checkbox"
                className="w-5 h-5 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
          checked={useSameForBilling}
          onChange={() => setUseSameForBilling(!useSameForBilling)}
        />
              <label className="text-sm font-medium text-blue-800 dark:text-blue-200">
                Fatura için aynı adresi kullan
              </label>
            </div>
      </div>

      {!useSameForBilling && (
            <div className="bg-card rounded-xl shadow-md border border-border/50 p-6 mt-4">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="p-3 rounded-full bg-green-500/10">
                  <Home className="h-6 w-6 text-green-500" />
                </div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                  Fatura Adresi
                </h3>
              </div>
        <div className="flex flex-col gap-4">
          {addressList.map((address, index) => (
            <AddressCard
              key={index}
              address={address}
              onSelect={() => handleSelect(addressList.indexOf(address), "billing")}
              type="billing"
            />
          ))}
              </div>
        </div>
      )}
        </div>
      </div>
    </div>
  );
};

export default UserAddresses;