import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const ThankYouPage = () => {
  const reduxOrder = useSelector((state) => state.order);
  const [viewOrder, setViewOrder] = useState(null);

  useEffect(() => {
    
    if (reduxOrder && reduxOrder.orderId) {
      setViewOrder(reduxOrder);
      return;
    }

    
    const guestRaw = localStorage.getItem("guest_order_details");
    if (guestRaw) {
      try {
        const dto = JSON.parse(guestRaw);
        const normalized = {
          orderId: dto?.orderId ?? dto?.id ?? null,
          soldProducts: dto?.soldProducts ?? [],
          paymentStatus: dto?.paid ?? false,
          orderedAt: dto?.createdAt ?? null,
          status: dto?.status ?? "",
          threeDSHtmlContent: dto?.paymentHtml ?? "",
        };
        setViewOrder(normalized);
      } catch (e) {
        console.error("Failed to parse guest_order_details:", e);
      }
    }
  }, [reduxOrder]);

  if (!viewOrder || !viewOrder.orderId) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900 dark:border-gray-100"></div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 my-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg transition-colors duration-200">
      <div className="text-center mb-8">
        <h1 className="font-bold text-3xl text-gray-800 dark:text-gray-100 mb-3">Siparişiniz için Teşekkürler!</h1>
        <p className="text-gray-600 dark:text-gray-300">Siparişiniz Başarıyla Kaydedilmiştir.</p>
      </div>

      <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg mb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">Sipariş Detayları</h2>
        <div className="space-y-4">
          {(viewOrder.soldProducts ?? []).map((product) => (
            <div
              key={product.id}
              className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="relative w-20 h-20 overflow-hidden rounded-lg">
                <img
                  src={product.img}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="ml-4 flex-grow">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">{product.name}</h3>
                <div className="text-gray-600 dark:text-gray-300">
                  {product.quantity} x ₺{Number(product.price).toFixed(2)}
                </div>
              </div>
              <div className="text-right font-medium text-gray-800 dark:text-gray-100">
                ₺{(product.quantity * product.price).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
        {[
          { label: "Sipariş Durumu", value: viewOrder.status ? "İşleme Alındı" : "Hazırlanıyor" },
          { label: "Ödeme Durumu", value: viewOrder.paymentStatus ? "Ödeme Alındı" : "Ödeme Bekleniyor" },
          { label: "Sipariş Zamanı", value: viewOrder.orderedAt ? new Date(viewOrder.orderedAt).toLocaleString() : "-" }
        ].map((item, index) => (
          <div key={index} className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
            <div className="text-gray-600 dark:text-gray-400 text-sm">{item.label}</div>
            <div className="font-semibold text-gray-800 dark:text-gray-100 mt-1">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThankYouPage;
