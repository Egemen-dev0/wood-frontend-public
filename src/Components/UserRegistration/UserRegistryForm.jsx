import React, { useState } from "react";
import AddressForm from "./AddressForm";
import { registerUser } from "../../ApiRelated/userRegistry";
import { GoogleLogin } from '@react-oauth/google';
import { sendSSOTokenGetLoginToken } from "../../ApiRelated/user";
import { useDispatch } from "react-redux";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/Components/ui/card";
import { Separator } from "@/Components/ui/separator";
import { useNavigate } from "react-router-dom";

const UserRegistryForm = ({ onSubmit }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    password: "",
    email: "",
    adress: {},
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddressChange = (newAddress) => {
    setFormData((prev) => ({
      ...prev,
      adress: newAddress,
    }));
  };

  const handleGoogleSSOLoginSuccess = (responsefromGoogle) => {
    window.dataLayer.push({
      'event': 'google-login',
    });
    sendSSOTokenGetLoginToken(responsefromGoogle, dispatch);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userRegistryBody = {
      name: formData.name,
      surname: formData.surname,
      password: formData.password,
      email: formData.email,
      address: {
        neighborhood: formData.adress.neighborhood,
        street: formData.adress.street,
        buildingNo: formData.adress.buildingNo,
        flat: formData.adress.flat,
        city: formData.adress.city,
        zipcode: formData.adress.zipcode,
        contactName: formData.adress.contactName,
        country: formData.adress.country,
      }
    };

    try {
      await registerUser(userRegistryBody);
      alert("Kayıt başarılı! Ana sayfaya yönlendiriliyorsunuz.");
      navigate("/");
    } catch (error) {
      console.error("Registration failed", error);
      alert("Kayıt sırasında bir hata oluştu.");
    }
  };

  return (
    <div className="flex justify-center items-center py-10 px-4">
      <Card className="w-full max-w-3xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Kayıt Ol</CardTitle>
          <CardDescription>
            Hızlıca kayıt olun ve alışverişe başlayın.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center gap-4 p-4 bg-muted/50 rounded-lg">
            <h3 className="font-semibold text-foreground">Google ile Hızlı Kayıt</h3>
            <div className="w-full flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSSOLoginSuccess}
                onError={() => console.log("Login Failed")}
                theme="outline"
                shape="rectangular"
                width="250"
              />
            </div>
            <p className="text-xs text-muted-foreground text-center max-w-xs">
              Google hesabınızla saniyeler içinde kayıt olun. Adres bilgilerinizi daha sonra ekleyebilirsiniz.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                veya manuel kayıt
              </span>
            </div>
          </div>

          <form id="registry-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Ad</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="surname">Soyad</Label>
                <Input
                  id="surname"
                  name="surname"
                  value={formData.surname}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Şifre</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-posta</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <AddressForm 
              userName={formData.name} 
              onAddressChange={handleAddressChange} 
            />
          </form>
        </CardContent>
        <CardFooter>
          <Button type="submit" form="registry-form" className="w-full">
            Kayıt Ol
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default UserRegistryForm;
