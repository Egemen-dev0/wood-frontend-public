import { useState } from 'react';
import { getTolkeinFromBackEnd, sendSSOTokenGetLoginToken } from '../../ApiRelated/user';
import { useDispatch, useSelector } from 'react-redux';
import { GoogleLogin } from '@react-oauth/google';
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { useNavigate } from 'react-router-dom';
import { Alert, AlertDescription, AlertTitle } from "@/Components/ui/alert";
import { AlertCircle } from "lucide-react";

function LoginForm({ onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loading: isLoading, error } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();  
    dispatch(getTolkeinFromBackEnd(email, password));
  };

  const handleGoogleSSOLoginSuccess = (responsefromGoogle) => {
    window.dataLayer.push({
      'event': 'google-login',
    });
  sendSSOTokenGetLoginToken(responsefromGoogle, dispatch);  
  };

  const handleRegisterClick = () => {
    if (onClose) onClose();
    navigate('/user-registry');
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-48 gap-4">
        <div className="animate-pulse font-bold text-2xl">Giriş Yapılıyor...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Hata</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="örnek@eposta.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Şifre</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <Button
          type="submit"
          className="w-full font-semibold"
        >
          Giriş Yap
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">Veya şununla devam et</span>
        </div>
      </div>

      <div className="flex justify-center">
        <GoogleLogin
          onSuccess={handleGoogleSSOLoginSuccess}
          onError={() => console.log("Login Failed")}
          theme="outline"
          shape="rectangular"
          width="100%"
        />
      </div>

      <div className="text-center text-sm">
        <span className="text-muted-foreground">Hesabınız yok mu? </span>
        <Button 
          variant="link" 
          className="p-0 h-auto font-semibold text-primary"
          onClick={handleRegisterClick}
        >
          Kayıt Ol
        </Button>
      </div>
    </div>
  );
}

export default LoginForm;
