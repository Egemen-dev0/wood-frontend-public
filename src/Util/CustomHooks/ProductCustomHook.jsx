import { useState, useEffect } from "react";
import { productRequests } from "../../ApiRelated/products";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshProducts = async () => {
    try {
      setIsLoading(true);
      const response = await productRequests.getAllProducts();
      setProducts(response);
      setError(null);
    } catch (err) {
      setError(err);
      console.error("Error fetching products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshProducts();
  }, []);

  return {
    products,
    isLoading,
    error,
    refreshProducts,
  };
};