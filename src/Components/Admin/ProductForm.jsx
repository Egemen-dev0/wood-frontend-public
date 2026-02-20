import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { ArrowLeft, Save, Plus, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import { productRequests } from "../../ApiRelated/products";
import { Separator } from "@/Components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/Components/ui/alert";
import { Switch } from "@/Components/ui/switch";

const ProductForm = ({ product, onClose }) => {
  const [status, setStatus] = useState({ type: null, message: '' });
  const [formData, setFormData] = useState({
    productname: product?.productname || '',
    categoryId: product?.category?.id || '',
    price: product?.price || '',
    img: product?.img || '',
    description: product?.description || '',
    itemType: product?.itemType || 'PHYSICAL',
    details: product?.productDetail?.details || '',
    video: product?.productDetail?.video || '',
    additionalImages: product?.productDetail?.images?.map(img => img.imageUrl) || [''],
    link: product?.link || '',
    discountamount: product?.discountamount || 0,
    discountstart: product?.discountstart ? product.discountstart.substring(0, 16) : '',
    discountend: product?.discountend ? product.discountend.substring(0, 16) : '',
    status: product?.status || 'ACTIVE',
    isdeleted: product?.isdeleted || false
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'categoryId' || name === 'discountamount' ? Number(value) : value
    }));
  };

  const handleSwitchChange = (name, checked) => {
    setFormData(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleImageChange = (index, value) => {
    const newImages = [...formData.additionalImages];
    newImages[index] = value;
    setFormData(prev => ({ ...prev, additionalImages: newImages }));
  };

  const addImageField = () => {
    setFormData(prev => ({ ...prev, additionalImages: [...prev.additionalImages, ''] }));
  };

  const removeImageField = (index) => {
    const newImages = formData.additionalImages.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, additionalImages: newImages }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Saving...' });
    
    const requestBody = {
      productname: formData.productname,
      category: { id: formData.categoryId },
      price: formData.price,
      img: formData.img,
      description: formData.description,
      itemType: formData.itemType,
      status: formData.status,
      isdeleted: formData.isdeleted,
      productDetail: {
        details: formData.details,
        video: formData.video,
        images: formData.additionalImages
          .filter(url => url.trim() !== '')
          .map(url => ({ imageUrl: url }))
      }
    };

    if (product) {
      requestBody.link = formData.link;
      requestBody.discountamount = formData.discountamount;
      if (formData.discountstart) requestBody.discountstart = new Date(formData.discountstart).toISOString();
      if (formData.discountend) requestBody.discountend = new Date(formData.discountend).toISOString();
    }

    try {
      if (product) {
        await productRequests.updateProduct(product.id, requestBody);
        setStatus({ type: 'success', message: 'Ürün başarıyla güncellendi!' });
      } else {
        await productRequests.createProduct(requestBody);
        setStatus({ type: 'success', message: 'Yeni ürün başarıyla oluşturuldu!' });
      }
      
      // Give the user a moment to see the success message before closing
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (error) {
      console.error("Error saving product:", error);
      setStatus({ type: 'error', message: 'Ürün kaydedilirken bir hata oluştu. Lütfen bilgileri kontrol edin.' });
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onClose} disabled={status.type === 'loading'}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <CardTitle>{product ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}</CardTitle>
        </div>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          {status.type === 'success' && (
            <Alert className="bg-green-50 border-green-200 text-green-800">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertTitle>Başarılı</AlertTitle>
              <AlertDescription>{status.message}</AlertDescription>
            </Alert>
          )}

          {status.type === 'error' && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Hata</AlertTitle>
              <AlertDescription>{status.message}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Temel Bilgiler</h3>
              <div className="space-y-2">
                <Label htmlFor="productname">Ürün Adı</Label>
                <Input id="productname" name="productname" value={formData.productname} onChange={handleChange} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Fiyat (₺)</Label>
                  <Input id="price" name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="categoryId">Kategori ID</Label>
                  <Input id="categoryId" name="categoryId" type="number" value={formData.categoryId} onChange={handleChange} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="itemType">Ürün Türü</Label>
                <select 
                  id="itemType" 
                  name="itemType" 
                  value={formData.itemType} 
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="PHYSICAL">Fiziksel</option>
                  <option value="DIGITAL">Dijital</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Kısa Açıklama</Label>
                <textarea 
                  id="description" name="description" value={formData.description} onChange={handleChange}
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
            </div>

            {/* Media & Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Medya & Detaylar</h3>
              <div className="space-y-2">
                <Label htmlFor="img">Ana Görsel URL</Label>
                <Input id="img" name="img" value={formData.img} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="video">Video URL (Opsiyonel)</Label>
                <Input id="video" name="video" value={formData.video} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="details">Teknik Detaylar</Label>
                <textarea 
                  id="details" name="details" value={formData.details} onChange={handleChange}
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder="Örn: Boyutlar, Malzemeler..."
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Status & Lifecycle */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Görünürlük & Durum</h3>
              <div className="space-y-2">
                <Label htmlFor="status">Ürün Durumu</Label>
                <select 
                  id="status" 
                  name="status" 
                  value={formData.status} 
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="Active">Aktif (Mağazada Görünür)</option>
                  <option value="TESTING">Test (Sadece Admin Panelinde Görünür)</option>
                  <option value="Deleted">Silindi (Gizli)</option>
                </select>
              </div>
              <div className="flex items-center justify-between space-x-2 pt-2">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="isdeleted">Yumuşak Silme (Soft Delete)</Label>
                  <span className="text-xs text-muted-foreground">İşaretlendiğinde ürün genel listelerden gizlenir.</span>
                </div>
                <Switch 
                  id="isdeleted" 
                  checked={formData.isdeleted} 
                  onCheckedChange={(checked) => handleSwitchChange('isdeleted', checked)} 
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Discount & SEO (Only for Edit or shown conditionally) */}
          {product && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-4">
                  <h3 className="text-lg font-semibold border-b pb-2">Promosyon</h3>
                  <div className="space-y-2">
                    <Label htmlFor="discountamount">İndirim Miktarı</Label>
                    <Input id="discountamount" name="discountamount" type="number" value={formData.discountamount} onChange={handleChange} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="discountstart">Başlangıç</Label>
                      <Input id="discountstart" name="discountstart" type="datetime-local" value={formData.discountstart} onChange={handleChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="discountend">Bitiş</Label>
                      <Input id="discountend" name="discountend" type="datetime-local" value={formData.discountend} onChange={handleChange} />
                    </div>
                  </div>
               </div>
               <div className="space-y-4">
                  <h3 className="text-lg font-semibold border-b pb-2">SEO</h3>
                  <div className="space-y-2">
                    <Label htmlFor="link">URL Uzantısı (Link)</Label>
                    <Input id="link" name="link" value={formData.link} onChange={handleChange} placeholder="luxury-chair-v2" />
                  </div>
               </div>
            </div>
          )}

          <Separator />

          {/* Additional Images */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Ek Görseller</h3>
              <Button type="button" variant="outline" size="sm" onClick={addImageField}>
                <Plus className="w-4 h-4 mr-1" /> Görsel Ekle
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {formData.additionalImages.map((url, index) => (
                <div key={index} className="flex gap-2">
                  <Input 
                    value={url} 
                    onChange={(e) => handleImageChange(index, e.target.value)} 
                    placeholder="Görsel URL"
                  />
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeImageField(index)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2 border-t pt-6">
          <Button type="button" variant="outline" onClick={onClose} disabled={status.type === 'loading'}>İptal</Button>
          <Button type="submit" className="flex items-center gap-2" disabled={status.type === 'loading'}>
            <Save className="w-4 h-4" />
            {status.type === 'loading' ? 'Kaydediliyor...' : (product ? 'Ürünü Güncelle' : 'Ürünü Oluştur')}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default ProductForm;
