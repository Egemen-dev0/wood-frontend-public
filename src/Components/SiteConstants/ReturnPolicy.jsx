import { Helmet } from "react-helmet-async";

const ReturnPolicy = () => {
    return (
        <>
            <Helmet>
                <title>İade ve Teslimat Şartları | Ahşap Home</title>
                <meta name="description" content="Ahşap Home web sitesinin iade, değişim ve teslimat koşulları hakkında detaylı bilgi." />
                <meta name="keywords" content="iade politikası, teslimat şartları, kargo, değişim" />
                <meta property="og:title" content="İade ve Teslimat Şartları | Ahşap Home" />
                <meta property="og:description" content="Web sitemizin iade, değişim ve teslimat koşulları hakkında bilgi edinin." />
                <link rel="canonical" href="https://www.mydomain.com/iadesartlari" />
            </Helmet>

            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-6">Teslimat ve İade Şartları</h1>
                <div className="prose max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Teslimat Şartları</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Siparişleriniz, ödeme onaylandıktan sonra maksimum 7 iş günü içinde kargoya verilir.</li>
                            <li>Teslimat süresi, bulunduğunuz şehre ve kargo firmasının yoğunluğuna bağlı olarak ortalama 3-4 iş günü sürebilir.</li>
                            <li>Kargo takip numaranız, siparişiniz kargoya verildiğinde e-posta veya SMS yoluyla tarafınıza iletilir.</li>
                            <li>Ürünlerinizi teslim alırken, paketin hasar görmediğinden emin olun. Eğer bir hasar fark ederseniz, kargo görevlisinin yanında tutanak tutturun ve bizimle hemen iletişime geçin.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">İade ve Değişim Şartları</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Satın aldığınız ürünleri, teslim aldığınız tarihten itibaren 14 gün içinde iade edebilirsiniz.</li>
                            <li>İade edilecek ürünlerin kullanılmamış, etiketi çıkarılmamış ve orijinal ambalajında olması gerekmektedir.</li>
                            <li>Özel üretim veya kişiye özel hazırlanan ürünler iade kapsamı dışındadır.</li>
                            <li>İade işlemi için bizimle e-posta üzerinden iletişime geçerek iade sürecini başlatabilirsiniz.</li>
                            <li>İade onaylandıktan sonra, ödemeniz anlaşmalı bankanın iade politikasına bağlı olarak belirlenen iş günü içinde tarafınıza iade edilecektir.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Hasarlı veya Eksik Ürünler</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Eğer siparişinizde eksik veya hatalı bir ürün varsa, ürünü teslim aldıktan sonra 7 gün içinde bizimle iletişime geçerek değişim veya iade talebinde bulunabilirsiniz.</li>
                            <li>Hasarlı veya yanlış ürünlerin değişimi için, tarafımıza ürün fotoğraflarını içeren bir e-posta göndermeniz gerekmektedir.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">📩 İletişim için:</h2>
                        <p>E-posta: info@mydomain.com</p>
                    </section>
                </div>
            </div>
        </>
    );
};

export default ReturnPolicy;