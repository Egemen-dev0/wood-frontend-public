import { Helmet } from "react-helmet-async";

const CookiePolicy = () => {
  return (
    <>
      <Helmet>
        <title>Çerez Politikası | Ahşap Home</title>
        <meta name="description" content="Ahşap Home web sitesinin çerez politikası, çerez kullanımı ve gizlilik hakkında detaylı bilgi." />
        <meta name="keywords" content="çerez politikası, gizlilik, cookie policy, KVKK" />
        <meta property="og:title" content="Çerez Politikası | Ahşap Home" />
        <meta property="og:description" content="Web sitemizin çerez politikası ve kullanıcı gizliliği hakkında bilgi edinin." />
        <link rel="canonical" href="https://www.mydomain.com/cerez-politikasi" />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Çerez Politikası</h1>
        <div className="prose max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Giriş</h2>
            <p>
              Bu Çerez Politikası, şirketimiz Ahşap Home tarafından işletilen www.mydomain.com internet sitesinde kullanılan çerezlerin nasıl toplandığını, kullanıldığını ve yönetildiğini açıklamaktadır.
            </p>
            <p>
              Web sitemizi ziyaret ettiğinizde, deneyiminizi iyileştirmek ve size özel hizmetler sunmak için çerezler kullanılmaktadır. Bu sayfada, çerezlerin ne olduğu, hangi tür çerezleri kullandığımız ve çerez tercihlerinizi nasıl yönetebileceğiniz hakkında bilgi bulabilirsiniz.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Çerez (Cookie) Nedir?</h2>
            <p>
              Çerezler, ziyaret ettiğiniz web siteleri tarafından cihazınıza (bilgisayar, tablet, telefon) kaydedilen küçük metin dosyalarıdır. Çerezler, web sitelerinin daha verimli çalışmasını sağlamak, kullanıcı tercihlerini hatırlamak ve web sitesi trafiğini analiz etmek için kullanılır.
            </p>
            <p>
              Çerezler, cihazınıza zarar vermez ve kişisel verilerinizi doğrudan saklamaz. Ancak, bazı çerezler kullanıcı deneyiminizi kişiselleştirmek için kimlik bilgilerinizi hatırlayabilir.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Kullandığımız Çerez Türleri</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Zorunlu Çerezler:</strong> Bu çerezler, web sitesinin temel işlevlerini yerine getirmesi için gereklidir. Zorunlu çerezler olmadan, site düzgün çalışamaz.
                <br />📌 Örnekler: Oturum açma bilgilerini saklayan çerezler, güvenlik çerezleri, sayfa gezinme çerezleri.
              </li>
              <li>
                <strong>Analitik ve Performans Çerezleri:</strong> Bu çerezler, web sitemizin performansını ölçmek ve kullanıcı deneyimini geliştirmek için kullanılır. Web sitesinin hangi sayfalarının daha sık ziyaret edildiğini ve kullanıcıların site içinde nasıl hareket ettiğini analiz etmek için kullanılır.
                <br />📌 Örnekler: Google Analytics, Hotjar gibi araçlarla toplanan çerezler.
              </li>
              <li>
                <strong>Reklam ve Hedefleme Çerezleri:</strong> Bu çerezler, kullanıcıların ilgi alanlarına uygun reklamlar göstermek ve pazarlama kampanyalarının etkinliğini ölçmek için kullanılır.
                <br />📌 Örnekler: Facebook Pixel, Google Ads çerezleri.
              </li>
              <li>
                <strong>Fonksiyonel Çerezler:</strong> Bu çerezler, kullanıcı tercihlerini hatırlayarak daha iyi bir deneyim sunmak için kullanılır.
                <br />📌 Örnekler: Dil tercihlerini hatırlayan çerezler, alışveriş sepetindeki ürünleri kaydeden çerezler.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Çerezleri Yönetme ve Silme</h2>
            <p>
              Tarayıcınızın ayarlarını değiştirerek çerezleri kabul edebilir, reddedebilir veya silebilirsiniz. Ancak, bazı çerezleri devre dışı bırakmanız durumunda web sitemizin bazı bölümleri düzgün çalışmayabilir.
            </p>
            <p>
              �� Çerez Ayarlarını Yönetmek İçin:
              <ul className="list-disc pl-5 space-y-2">
                <li>Google Chrome: chrome://settings/cookies</li>
                <li>Mozilla Firefox: about:preferences#privacy</li>
                <li>Safari: [Preferences  Privacy](Preferences Privacy)</li>
                <li>Microsoft Edge: edge://settings/content/cookies</li>
              </ul>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Üçüncü Taraf Çerezleri</h2>
            <p>
              Web sitemizde, üçüncü taraf hizmet sağlayıcılarının (örneğin, Google, Facebook, iyzico) çerezleri kullanılabilir. Bu çerezler, üçüncü taraf siteler tarafından yönetildiğinden, ilgili sitelerin çerez politikalarını incelemenizi öneririz.
            </p>
            <p>
              Örnek olarak, Google Analytics çerezleri hakkında daha fazla bilgi için şu bağlantıyı ziyaret edebilirsiniz: <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/cookies</a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Çerez Politikası Güncellemeleri</h2>
            <p>
              Bu çerez politikası zaman zaman güncellenebilir. Güncellemeleri takip etmek için bu sayfayı düzenli olarak kontrol edebilirsiniz.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">📩 İletişim Bilgileri</h2>
            <p>
              Herhangi bir sorunuz veya çerezler hakkında bilgi almak için bizimle iletişime geçebilirsiniz:
              <br />E-posta: info@mydomain.com
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default CookiePolicy;