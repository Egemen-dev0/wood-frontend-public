import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Separator } from "@/Components/ui/separator";
import { PlusCircle, Package, Edit, Trash2, ShoppingCart, TestTube2, AlertTriangle } from "lucide-react";
import { productRequests } from "../../ApiRelated/products";
import ProductForm from "./ProductForm";
import { useDispatch } from 'react-redux';
import { addProdToCartAction } from '../../Actions/BasketActions';
import { Badge } from "@/Components/ui/badge";

const AdminPanel = () => {
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const [testProducts, setTestProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingTests, setLoadingTests] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productRequests.getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTestProducts = async () => {
    try {
      setLoadingTests(true);
      const data = await productRequests.getProductsByStatus('TESTING');
      setTestProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch testing products:", error);
      setTestProducts([]);
    } finally {
      setLoadingTests(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchTestProducts();
  }, []);

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsEditing(true);
  };

  const handleAddNew = () => {
    setSelectedProduct(null);
    setIsEditing(true);
  };

  const handleAddToCart = (product) => {
    dispatch(addProdToCartAction(product.id, 1));
  };

  const handleCloseForm = () => {
    setIsEditing(false);
    setSelectedProduct(null);
    fetchProducts();
    fetchTestProducts();
  };

  const handleDelete = async (productId) => {
    if (window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) {
      try {
        await productRequests.deleteProductById(productId);
        fetchProducts();
        fetchTestProducts();
      } catch (error) {
        console.error("Failed to delete product:", error);
        alert("Ürün silinirken bir hata oluştu.");
      }
    }
  };

  if (isEditing) {
    return (
      <div className="container mx-auto py-10 px-4">
        <ProductForm 
          product={selectedProduct} 
          onClose={handleCloseForm} 
        />
      </div>
    );
  }

  const ProductCard = ({ product, isTest = false }) => (
    <Card key={product.id} className={`overflow-hidden transition-all hover:shadow-md ${isTest ? 'border-amber-200 bg-amber-50/30' : ''}`}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-xl">{product.productname || product.name}</CardTitle>
              {isTest && <Badge variant="warning" className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200">TESTING</Badge>}
            </div>
            <CardDescription>
              {typeof product.category === 'object' ? `Category ID: ${product.category?.id}` : product.category}
            </CardDescription>
          </div>
          {isTest ? <TestTube2 className="w-5 h-5 text-amber-600" /> : <Package className="w-5 h-5 text-muted-foreground" />}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold">${product.price}</span>
          <div className="flex gap-2">
            {isTest && (
              <Button variant="outline" size="icon" className="border-amber-200 hover:bg-amber-100 text-amber-700" onClick={() => handleAddToCart(product)} title="Add to Test Basket">
                <ShoppingCart className="w-4 h-4" />
              </Button>
            )}
            <Button variant="outline" size="icon" onClick={() => handleEdit(product)}>
              <Edit className="w-4 h-4" />
            </Button>
            <Button variant="destructive" size="icon" onClick={() => handleDelete(product.id)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto py-10 px-4 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
          <p className="text-muted-foreground">Manage your store's products and catalog.</p>
        </div>
        <Button onClick={handleAddNew} className="flex items-center gap-2">
          <PlusCircle className="w-4 h-4" />
          Add New Product
        </Button>
      </div>

      <Separator />

      {/* Test Products Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <TestTube2 className="w-6 h-6 text-amber-600" />
          <h2 className="text-2xl font-semibold tracking-tight">Quality Assurance & Testing</h2>
        </div>
        <p className="text-sm text-muted-foreground">Products in "TESTING" status. These are only visible to you and can be used for end-to-end checkout verification.</p>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loadingTests ? (
            Array.from({ length: 1 }).map((_, i) => (
              <Card key={i} className="animate-pulse border-amber-100">
                <CardHeader className="h-24 bg-amber-50/50" />
                <CardContent className="h-32" />
              </Card>
            ))
          ) : testProducts.length > 0 ? (
            testProducts.map((product) => (
              <ProductCard key={product.id} product={product} isTest={true} />
            ))
          ) : (
            <div className="col-span-full py-10 text-center border-2 border-dashed rounded-lg bg-muted/30">
              <AlertTriangle className="w-8 h-8 mx-auto text-muted-foreground mb-3 opacity-50" />
              <h3 className="text-md font-medium text-muted-foreground">No testing products active</h3>
              <p className="text-xs text-muted-foreground">Change a product status to "TESTING" to see it here.</p>
            </div>
          )}
        </div>
      </section>

      <Separator />

      {/* Main Catalog Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Package className="w-6 h-6" />
          <h2 className="text-2xl font-semibold tracking-tight">Active Catalog</h2>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader className="h-24 bg-muted/50" />
                <CardContent className="h-32" />
              </Card>
            ))
          ) : products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">No active products found</h3>
              <p className="text-muted-foreground">Start by adding your first product to the catalog.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminPanel;
