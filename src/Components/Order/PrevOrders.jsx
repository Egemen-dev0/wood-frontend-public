import React, { useState, useEffect } from 'react';
import { getPreviousOrders } from '../../ApiRelated/order';



const PrevOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchOrders = async () => {
    const ordersResponse = await getPreviousOrders();
    setOrders(ordersResponse);
    setLoading(false);
  };

  fetchOrders();
}, []);

  if (loading) {
    return (
      <div className="flex items-center animate animate-pulse justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900 dark:border-gray-100"></div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 my-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
        Önceki Siparişlerim
      </h1>

      <div className="space-y-8">
        {orders.map((order) => (
          <div 
            key={order.orderId}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                Sipariş #{order.orderId}
              </h2>
              <span className={`px-3 py-1 rounded-full text-sm ${
                order.paid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {order.paid ? 'Ödendi' : 'Ödeme Bekliyor'}
              </span>
            </div>

            <div className="space-y-4">
              {order.soldProducts.map((product) => (
                <div 
                  key={`${order.orderId}-${product.id}`}
                  className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="relative w-20 h-20 overflow-hidden rounded-lg">
                    <img 
                      src={product.img} 
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <div className="ml-4 flex-grow">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                      {product.name}
                    </h3>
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

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-gray-600 dark:text-gray-400 text-sm">Sipariş Durumu</div>
                <div className="font-semibold text-gray-800 dark:text-gray-100 mt-1">
                  {order.status}
                </div>
              </div>
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-gray-600 dark:text-gray-400 text-sm">Ödeme Durumu</div>
                <div className="font-semibold text-gray-800 dark:text-gray-100 mt-1">
                  {order.paid ? 'Ödeme Alındı' : 'Ödeme Bekleniyor'}
                </div>
              </div>
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-gray-600 dark:text-gray-400 text-sm">Sipariş Zamanı</div>
                <div className="font-semibold text-gray-800 dark:text-gray-100 mt-1">
                  {new Date(order.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrevOrders;