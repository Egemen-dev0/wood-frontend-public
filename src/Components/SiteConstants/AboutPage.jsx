import { Helmet } from "react-helmet-async";

const AboutPage = () => {
    return (
        <>
            <Helmet>
                <title>Hakkımızda | Ahşap Home</title>
                <meta name="description" content="Anadolu'nun el emeği ürünlerini keşfedin. Geleneksel üretim yöntemleriyle hazırlanan ürünleri doğrudan üreticilerden sizlere ulaştırıyoruz." />
                <meta name="keywords" content="el emeği, Anadolu, geleneksel ürünler, yerel üreticiler" />
                <meta property="og:title" content="Hakkımızda | Ahşap Home" />
                <meta property="og:description" content="Anadolu'nun el emeği ürünlerini keşfedin ve yerel üreticileri destekleyin." />
                <link rel="canonical" href="https://www.mydomain.com/hakkimizda" />
            </Helmet>

            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-6">Hakkımızda</h1>
                <div className="prose max-w-none">
                    <p className="mb-4">
                        Anadolu'nun dört bir yanında el emeğiyle üretilen ürünleri keşfetmek, bu emeği desteklemek ve yine Anadolu'daki insanlarla buluşturmak için yola çıktık.

                        Geleneksel üretim yöntemleriyle hazırlanan el yapımı ürünleri, doğrudan üreticilerden toplayarak güvenilir ve adil bir alışveriş deneyimi sunuyoruz. Amacımız, yerel üreticileri desteklerken, kaliteli ve özgün ürünleri sizlerle buluşturmaktır.
                    </p>
                    <p className="mb-4">
                        Biz, sadece bir e-ticaret platformu değiliz; Anadolu'nun kültürel mirasını yaşatan, el emeğinin değerini bilen ve bunu geleceğe taşıyan bir köprüyüz.

                        Bizi tercih ettiğiniz için teşekkür ederiz!
                    </p>
                </div>
                <div className="mt-12 border-t pt-8">
                    <h2 className="text-2xl font-semibold mb-4">Diğer Projelerimiz</h2>
                    <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                        <p className="mb-4 text-gray-700 dark:text-gray-300">
                            Farklı alanlarda geliştirdiğimiz projelerimizle daha geniş bir yelpazede hizmet sunmayı hedefliyoruz. 
                            Bu projeler, farklı ihtiyaçlara yönelik çözümler sunarken, aynı kalite ve güven anlayışını taşımaktadır.
                        </p>
                        <div className="space-y-4">
                            <a
                                href="https://www.influencerhomie.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-between p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md transition-all duration-300"
                            >
                                <div>
                                    <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-1">
                                        Influencer Homie
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        Influencer Homie Sağlık Rehberi
                                    </p>
                                </div>
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    className="h-5 w-5 text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors"
                                    fill="none" 
                                    viewBox="0 0 24 24" 
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </a>
                            
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                            Not: Bu bağlantılar, farklı alanlardaki bağımsız projelerimize yönlendirir. 
                            Her proje, kendi alanında uzmanlaşmış ekipler tarafından yönetilmektedir.
                        </p>
                    </div>
                </div>

            </div>
        </>
    );
};

export default AboutPage;