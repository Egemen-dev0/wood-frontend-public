import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Helmet } from 'react-helmet-async';
import { HeroCarousel } from "./HeroCarousel";
import { ProductShowcase } from "./ProductShowcase";

const HomePageComp = () => {
const navigate = useNavigate();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MY COMPANY",
    "url": "mydomain.com",
    "logo": "logo.svg",
    "description": "Anadolu'nun kalbinden gelen el yapımı ahşap ürünler ve otantik tasarımlar.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "TR"
    }
  };

  return (
    <>
      <Helmet>
        <title>Ahşap Home | El Yapımı Ahşap Dekorasyon ve Otantik Tasarımlar</title>
        <meta name="description" content="Anadolu'nun kalbinden gelen el yapımı ahşap ürünler, dekoratif tasarımlar ve otantik hediyelik eşyaları keşfedin. Kaliteli işçilik ve doğal malzemelerle üretilen eşsiz parçalar." />
        <meta name="keywords" content="ahşap dekorasyon, el yapımı ahşap, katlanabilir sehpa, ahşap çalışma masası, ahşap hediyelik, ahşap mobilya, doğal ahşap tasarım" />
        
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Ahşap Home | El Yapımı Ahşap Dekorasyon" />
        <meta property="og:description" content="El yapımı ahşap ürünler ve otantik Anadolu tasarımları." />
        <meta property="og:image" content="https://mydomain.com/logo/logosansbackground.png" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      
      <div>
        <h1 className="sr-only">Ahşap Home - El Yapımı Ahşap Dekorasyon ve Otantik Anadolu El Sanatları</h1>
        <HeroCarousel />
        <ProductShowcase />
      </div>
    </>
  );
};

export default HomePageComp;
