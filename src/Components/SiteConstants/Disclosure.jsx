import { Helmet } from "react-helmet-async";

const Disclosure = () => {
  return (
    <>
      <Helmet>
        <title>Gizlilik Politikası | Ahşap Home</title>
        <meta name="description" content="Ahşap Home web sitesinin gizlilik politikası ve kişisel verilerin korunması hakkında detaylı bilgi." />
        <meta name="keywords" content="gizlilik politikası, KVKK, kişisel veriler, veri güvenliği" />
        <meta property="og:title" content="Gizlilik Politikası | Ahşap Home" />
        <meta property="og:description" content="Web sitemizin gizlilik politikası ve kişisel verilerin korunması hakkında bilgi edinin." />
        <link rel="canonical" href="https://www.mydomain.com/gizlilik-politikasi" />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Gizlilik ve Güvenlik Politikası</h1>
        
        <div className="prose max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Giriş</h2>
            <p className="mb-4">
              Bu Gizlilik ve Güvenlik Politikası, Ahşap Homefirmamız 
              tarafından işletilen web sitemizde toplanan, kullanılan ve korunan 
              kişisel verileri açıklamaktadır.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Kişisel Verilerin Toplanması ve Kullanımı</h2>
            <p className="mb-4">Toplanan veriler:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Üyelik ve Sipariş Bilgileri: İsim, soyisim, telefon, adres, e-posta</li>
              <li>Ödeme Bilgileri: Kredi kartı veya banka kartı bilgileri (SSL ile şifrelenmiş)</li>
              <li>Cihaz ve Tarayıcı Bilgileri: IP adresi, çerezler</li>
              <li>Müşteri Hizmetleri ve Destek Talepleri</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Veri Güvenliği</h2>
            <p className="mb-4">
              Firmamız, kullanıcı verilerini korumak için SSL şifreleme ve güncel 
              güvenlik teknolojilerini kullanmaktadır. Kişisel verileriniz yasal 
              zorunluluklar dışında üçüncü taraflarla paylaşılmamaktadır.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Çerez (Cookie) Politikası</h2>
            <p className="mb-4">
              Web sitemiz, kullanıcı deneyimini geliştirmek ve hizmet kalitesini 
              artırmak için çerezler kullanmaktadır. Çerez ayarlarınızı tarayıcı 
              ayarlarınızdan değiştirebilirsiniz.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">📩 İletişim Bilgileri</h2>
            <p>
              Firma: Anadoludan Geldik
              <br />E-posta: info@anadoludangeldik.com
              <br />Son Güncelleme: {new Date().toLocaleDateString('tr-TR')}
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default Disclosure;