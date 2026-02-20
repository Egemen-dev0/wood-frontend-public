import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Facebook, Twitter, Youtube, ExternalLink } from 'lucide-react';

const Footer = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        setIsDarkMode(darkModeMediaQuery.matches);

        const handleChange = (e) => setIsDarkMode(e.matches);
        darkModeMediaQuery.addEventListener('change', handleChange);

        return () => darkModeMediaQuery.removeEventListener('change', handleChange);
    }, []);

    return (
      <footer className="bg-card border-t border-border mt-16">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Corporate Section */}
            <div>
              <h2 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                <ExternalLink className="h-5 w-5 text-primary" />
                Kurumsal
              </h2>
              <div className="space-y-3">
                <Link 
                  to="/hakkimizda" 
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline"
                >
                  Hakkımızda
                </Link>
                <Link 
                  to="/return-policy" 
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline"
                >
                  Teslimat ve İade Şartları
                </Link>
                <Link 
                  to="/cookie-policy" 
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline"
                >
                  Çerez Politikası
                </Link>
                <Link 
                  to="/disclosure" 
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200 hover:underline"
                >
                  Gizlilik Politikası
                </Link>
              </div>
            </div>

            {/* Social Media Section */}
            <div>
              <h2 className="text-lg font-bold text-foreground mb-6">Sosyal Medya</h2>
              <div className="flex gap-4">
                <a 
                  href="#" 
                  className="p-3 rounded-full bg-muted/20 hover:bg-primary hover:text-white transition-all duration-300 text-muted-foreground hover:scale-110"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="p-3 rounded-full bg-muted/20 hover:bg-primary hover:text-white transition-all duration-300 text-muted-foreground hover:scale-110"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="p-3 rounded-full bg-muted/20 hover:bg-primary hover:text-white transition-all duration-300 text-muted-foreground hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Payment Security Section */}
            <div>
              <h2 className="text-lg font-bold text-foreground mb-6">Güvenli Ödeme</h2>
              <div className="flex items-center">
                <img
                  src="https://merzifondokumaproj.s3.eu-central-1.amazonaws.com/eComRelated/icons/logo_band_colored%402x.png"
                  alt="Payment Security"
                  className="h-8 object-contain opacity-80 hover:opacity-100 transition-opacity duration-200"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                256-bit SSL ile güvenli alışveriş
              </p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-muted-foreground text-sm">
              © 2024 Ahşap Home - Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </footer>
    );
  };

  export default Footer;