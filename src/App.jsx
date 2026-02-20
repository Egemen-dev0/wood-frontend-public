import { useEffect, useState, lazy, Suspense } from "react";
import "./App.css";
import Navbar from "./Components/SiteConstants/navBar";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePageComp from "./Components/HomePageComp/HomeIndex";
import { useDispatch, useSelector } from "react-redux";
import { HelmetProvider } from "react-helmet-async";
import { fetchUserFromLocale } from "./ApiRelated/user";
import Footer from "./Components/SiteConstants/Footer";
import ConsentBanner from "./Components/SiteConstants/ConsentBanner";
import { Button } from "@/Components/ui/button";
import { X } from "lucide-react";
import { Skeleton } from "@/Components/ui/skeleton";

const UserDetailIndex = lazy(() => import("./Components/User/UserDetailIndex"));
const UserRegistryForm = lazy(() => import("./Components/UserRegistration/UserRegistryForm"));
const CheckOutIndex = lazy(() => import("./Components/CheckOutPage/CheckOutIndex"));
const AddressList = lazy(() => import("./Components/Address/AdressList"));
const AddAddress = lazy(() => import("./Components/Address/AddAddress"));
const PrevOrders = lazy(() => import("./Components/Order/PrevOrders"));
const ShoppingCart = lazy(() => import("./Components/CheckOutPage/ShoppingCart"));
const ThankYouPage = lazy(() => import("./Components/Payment/ThankYouPage"));
const GuestCheckoutIndex = lazy(() => import("./Components/Guest/GuestCheckoutIndex"));
const Render3DSContent = lazy(() => import("./Components/Payment/Render3DSContent"));
const CookiePolicy = lazy(() => import("./Components/SiteConstants/CookiePolicy"));
const AboutPage = lazy(() => import("./Components/SiteConstants/AboutPage"));
const ReturnPolicy = lazy(() => import("./Components/SiteConstants/ReturnPolicy"));
const Disclosure = lazy(() => import("./Components/SiteConstants/Disclosure"));
const AdminPanel = lazy(() => import("./Components/Admin/AdminPanel"));
const ProtectedRoute = lazy(() => import("./Components/Admin/ProtectedRoute"));

const PageLoader = () => (
  <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-4">
    <Skeleton className="h-12 w-64" />
    <Skeleton className="h-4 w-96" />
    <Skeleton className="h-4 w-80" />
  </div>
);

function App() {
  const [isCartOpen, setCartOpen] = useState(false);
  const basket = useSelector((state) => state.basket);
  const dispatch = useDispatch();

  useEffect(() => {
    const auth = localStorage.getItem("auth");
    if (auth) {
      dispatch(fetchUserFromLocale());
    }
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HelmetProvider>
        <Router>
          <Navbar
            onClick={() => setCartOpen(true)}
            products={basket?.cartItems}
          />
          
          {isCartOpen && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <div className="relative bg-background rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden border">
                <Suspense fallback={<PageLoader />}>
                  <ShoppingCart setIsCheckout={setCartOpen} />
                </Suspense>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 rounded-full"
                  onClick={() => setCartOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
          )}
          
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePageComp />} />
                <Route path="/user-details" element={<UserDetailIndex />} />
                <Route path="/user-registry" element={<UserRegistryForm />} />
                <Route path="/checkout" element={<CheckOutIndex />} />
                <Route path="/guest-checkout" element={<GuestCheckoutIndex />} />
                <Route path="/address-list" element={<AddressList />} />
                <Route path="/add-address" element={<AddAddress />} />
                <Route path="/previous-orders" element={<PrevOrders />} />
                <Route path="/thank-you" element={<ThankYouPage />} />
                <Route path="/3d-secure" element={<Render3DSContent />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
                <Route path="/hakkimizda" element={<AboutPage />} />
                <Route path="/return-policy" element={<ReturnPolicy />} />
                <Route path="/disclosure" element={<Disclosure />} />
                <Route 
                  path="/admin" 
                  element={
                    <ProtectedRoute>
                      <AdminPanel />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </Suspense>
          </main>

          <Footer />
          <ConsentBanner />
        </Router>
      </HelmetProvider>
    </div>
  );
}

export default App;
