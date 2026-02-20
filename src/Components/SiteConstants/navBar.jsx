import React, { useState, useEffect } from "react";
import { ShoppingCart, User, Sun, Moon, Menu, X, LogOut, MapPin, Package, UserCircle, Settings, Globe, Monitor, LayoutDashboard } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { clearUser } from "../../Actions/UserActions";
import LoginForm from "./Login";
import { getGuestCartItemCount } from "../../Util/guestCartUtil";
import { useTheme } from "../../Util/Context/ThemeContext";
import { AUTHORIZED_CREATOR_EMAIL, ROLE_CREATOR } from "../Admin/AdminConstants";

// Shadcn UI Components
import { Button } from "@/Components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/Components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/Components/ui/dialog";

const Navbar = ({ onClick, products }) => {
  const store = useSelector((state) => state.user);
  const [loginFormVisible, setLoginFormVisible] = useState(false);
  const [guestCartCount, setGuestCartCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();

  // Initialize guest cart count on component mount
  useEffect(() => {
    if (!store?.username) {
      setGuestCartCount(getGuestCartItemCount());
    }
  }, [store?.username]);

  // Listen for guest cart updates
  useEffect(() => {
    const handleGuestCartUpdate = (event) => {
      if (!store?.username) {
        const updatedCart = event.detail;
        const count = updatedCart.reduce((total, item) => total + item.quantity, 0);
        setGuestCartCount(count);
      }
    };

    window.addEventListener('guestCartUpdated', handleGuestCartUpdate);
    
    return () => {
      window.removeEventListener('guestCartUpdated', handleGuestCartUpdate);
    };
  }, [store?.username]);

  // Reset guest cart count when user logs in
  useEffect(() => {
    if (store?.username) {
      setGuestCartCount(0);
    }
  }, [store?.username]);

  const handleLogout = () => {
    localStorage.removeItem('auth');
    dispatch(clearUser());
    setGuestCartCount(getGuestCartItemCount());
    navigate("/");
  };

  const handleCartClick = () => {
    if (store?.username) {
      onClick();
    } else {
      navigate("/guest-checkout");
    }
  };

  const getTotalCartCount = () => {
    if (store?.username) {
      return products?.length || 0;
    } else {
      return guestCartCount;
    }
  };

  const totalCartCount = getTotalCartCount();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => navigate("/")} 
          className="flex cursor-pointer items-center transition-opacity hover:opacity-80"
        >
          <img
            src="/logo/logosansbackground.png"
            className="h-16 w-auto object-contain"
            alt="Logo"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* Settings Dropdown (Theme & Language) */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" title="Ayarlar">
                <Settings className="h-5 w-5 hover:rotate-90 transition-transform duration-500" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Ayarlar</DropdownMenuLabel>
              <DropdownMenuSeparator />
              
              <DropdownMenuItem onClick={toggleTheme}>
                {theme === 'light' ? (
                  <>
                    <Moon className="mr-2 h-4 w-4" />
                    <span>Koyu Tema</span>
                  </>
                ) : (
                  <>
                    <Sun className="mr-2 h-4 w-4" />
                    <span>Açık Tema</span>
                  </>
                )}
              </DropdownMenuItem>

              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <Globe className="mr-2 h-4 w-4" />
                  <span>Dil Seçimi</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem disabled>
                    <span>Türkçe (Aktif)</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled>
                    <span>English (Yakında)</span>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Cart */}
          <Button 
            variant="ghost" 
            size="icon"
            onClick={handleCartClick}
            className="relative"
            title={store?.username ? "Sepetim" : "Misafir Sepeti"}
          >
            <ShoppingCart className="h-5 w-5 hover:scale-110 transition-transform" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground rounded-full text-[10px] w-4 h-4 flex items-center justify-center font-bold shadow-md animate-pulse">
                {totalCartCount}
              </span>
            )}
          </Button>

          {/* User Menu */}
          {store?.username ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5 hover:scale-110 transition-transform" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Hesabım</DropdownMenuLabel>
                <div className="px-2 pb-2 text-xs text-muted-foreground">{store.username}</div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/user-details")}>
                  <UserCircle className="mr-2 h-4 w-4" />
                  <span>Profil Bilgileri</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/address-list")}>
                  <MapPin className="mr-2 h-4 w-4" />
                  <span>Adreslerim</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/previous-orders")}>
                  <Package className="mr-2 h-4 w-4" />
                  <span>Önceki Siparişlerim</span>
                </DropdownMenuItem>
                
                {store.email === AUTHORIZED_CREATOR_EMAIL && store.roles.some(role => role.rolename === ROLE_CREATOR) && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate("/admin")} className="font-semibold text-primary">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      <span>Yönetim Paneli</span>
                    </DropdownMenuItem>
                  </>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Çıkış Yap</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Dialog open={loginFormVisible} onOpenChange={setLoginFormVisible}>
              <DialogTrigger asChild>
                <Button 
                  variant="outline"
                  size="sm"
                  className={!store?.username && isProductDetailPage ? 'animate-pulse' : ''}
                >
                  <User className="mr-2 h-4 w-4" />
                  <span>Üye Girişi</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold tracking-tight text-center">Hoş Geldiniz</DialogTitle>
                  <DialogDescription className="text-center">
                    Hesabınıza giriş yapın
                  </DialogDescription>
                </DialogHeader>
                <LoginForm onClose={() => setLoginFormVisible(false)} />
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
