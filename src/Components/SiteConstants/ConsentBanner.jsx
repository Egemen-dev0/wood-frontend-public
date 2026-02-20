import { useEffect, useState } from "react";
import { useConsent } from "../../Util/Context/ConsentContext";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/Components/ui/dialog";
import { Switch } from "@/Components/ui/switch";
import { Label } from "@/Components/ui/label";
import { Cookie } from "lucide-react";

const ConsentBanner = () => {
  const { consent, handleConsent } = useConsent();
  const [showDetailedBanner, setShowDetailedBanner] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [localConsent, setLocalConsent] = useState({
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    
    if (consent.accepted === null) {
      const timer = setTimeout(() => setIsVisible(true), 1000); 
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [consent]);

  
  useEffect(() => {
    if (showDetailedBanner) {
      setLocalConsent({
        analytics: consent.analytics || false,
        marketing: consent.marketing || false,
      });
    }
  }, [showDetailedBanner, consent]);

  if (!isVisible && !showDetailedBanner) return null;

  return (
    <>
      {/* Main Banner */}
      {isVisible && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-in slide-in-from-bottom-full duration-500">
          <div className="container mx-auto max-w-4xl">
            <div className="bg-background/80 backdrop-blur-xl border rounded-2xl shadow-2xl p-6 flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="flex gap-4 items-start md:items-center">
                <div className="p-3 bg-primary/10 rounded-full shrink-0">
                  <Cookie className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg tracking-tight">Çerez Tercihleri</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Size daha iyi bir deneyim sunmak için çerezleri kullanıyoruz. Detaylı bilgi için{" "}
                    <Link to="/cookie-policy" className="text-primary hover:underline font-medium">
                      Çerez Politikamızı
                    </Link>{" "}
                    inceleyebilirsiniz.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                <Button 
                  variant="outline" 
                  onClick={() => setShowDetailedBanner(true)}
                  className="w-full sm:w-auto"
                >
                  Ayarlar
                </Button>
                <Button 
                  onClick={() => handleConsent({ accepted: true, analytics: true, marketing: true })}
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
                >
                  Tümünü Kabul Et
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Configuration Dialog */}
      <Dialog open={showDetailedBanner} onOpenChange={setShowDetailedBanner}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl">
              <Cookie className="w-6 h-6 text-primary" />
              Çerez Ayarları
            </DialogTitle>
            <DialogDescription className="pt-2">
              Hangi çerezlerin kullanılabileceğine karar verin. Zorunlu çerezler sitenin çalışması için gereklidir ve kapatılamaz.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 py-6">
            {/* Essential Cookies (Always On) */}
            <div className="flex items-center justify-between space-x-4 rounded-lg border p-4 bg-muted/50">
              <div className="space-y-0.5">
                <Label className="text-base font-semibold">Zorunlu Çerezler</Label>
                <p className="text-xs text-muted-foreground">
                  Site güvenliği ve temel fonksiyonlar için gereklidir.
                </p>
              </div>
              <Switch checked={true} disabled />
            </div>

            {/* Analytics Cookies */}
            <div className="flex items-center justify-between space-x-4 rounded-lg border p-4 hover:bg-muted/50 transition-colors">
              <div className="space-y-0.5">
                <Label htmlFor="analytics" className="text-base font-semibold cursor-pointer">
                  Analitik Çerezler
                </Label>
                <p className="text-xs text-muted-foreground">
                  Ziyaretçi sayısını ve site trafiğini analiz etmemizi sağlar.
                </p>
              </div>
              <Switch
                id="analytics"
                checked={localConsent.analytics}
                onCheckedChange={(checked) => 
                  setLocalConsent(prev => ({ ...prev, analytics: checked }))
                }
              />
            </div>

            {/* Marketing Cookies */}
            <div className="flex items-center justify-between space-x-4 rounded-lg border p-4 hover:bg-muted/50 transition-colors">
              <div className="space-y-0.5">
                <Label htmlFor="marketing" className="text-base font-semibold cursor-pointer">
                  Pazarlama Çerezleri
                </Label>
                <p className="text-xs text-muted-foreground">
                  İlgi alanlarınıza göre size özel içerikler sunmamızı sağlar.
                </p>
              </div>
              <Switch
                id="marketing"
                checked={localConsent.marketing}
                onCheckedChange={(checked) => 
                  setLocalConsent(prev => ({ ...prev, marketing: checked }))
                }
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setShowDetailedBanner(false)}>
              İptal
            </Button>
            <Button 
              onClick={() => {
                handleConsent({
                  accepted: true,
                  analytics: localConsent.analytics,
                  marketing: localConsent.marketing,
                });
                setShowDetailedBanner(false);
              }}
            >
              Tercihleri Kaydet
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ConsentBanner;