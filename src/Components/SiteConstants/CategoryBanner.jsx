import { useState } from "react";
import { useProducts } from "../../Util/CustomHooks/ProductCustomHook";
import { useNavigate } from "react-router-dom";
import { Helmet } from 'react-helmet-async';
import { Sparkles, ArrowRight, Grid3x3, Grid2x2 } from "lucide-react";

const CategoryBanner = () => {
  const { sortedByCategory } = useProducts();
  const [activeCategory, setActiveCategory] = useState(null);
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    navigate(`/category/${category}`);
  };

  const formatCategoryName = (category) => {
    if (!category) return '';
    return category
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  
  const getCategoryIcon = (category) => {
    return <Grid2x2 className="h-4 w-4" />;
  };

  const categories = Object.keys(sortedByCategory);

  return (
    <>
      {activeCategory && (
        <Helmet>
          <title>{`${formatCategoryName(activeCategory)} | Anadoludan Geldik`}</title>
          <meta 
            name="description" 
            content={`Discover our ${activeCategory.toLowerCase()} collection at Anadoludan Geldik. Browse authentic Turkish ${activeCategory.toLowerCase()} products direct from Anatolia.`}
          />
          <meta 
            property="og:title" 
            content={`${formatCategoryName(activeCategory)} | Anadoludan Geldik`}
          />
          <meta 
            property="og:description" 
            content={`Explore our collection of authentic Turkish ${activeCategory.toLowerCase()}. Find unique handmade items and traditional designs.`}
          />
        </Helmet>
      )}
      
      <div className="relative overflow-hidden bg-gradient-to-r from-background via-muted/20 to-background py-8">
        {/* Background decorations */}
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-2xl"></div>
        
        <div className="container mx-auto px-4 relative">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 shadow-lg">
              <Sparkles className="h-4 w-4" />
              <span>Kategoriler</span>
              <ArrowRight className="h-4 w-4" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent mb-2">
              Ürün Kategorileri
            </h2>
            <p className="text-muted-foreground">
              İlgilendiğiniz kategoriye göz atın ve özel ürünlerimizi keşfedin
            </p>
          </div>

          {/* Categories Grid */}
          <div className="relative">
            {/* Fade gradients for scroll indication */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
            
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex mt-2 justify-center space-x-4 px-8 pb-4 min-w-fit">
                {categories.map((category, index) => (
                  <button
                    key={category}
                    className={`
                      group relative flex-shrink-0
                      px-6 py-4 
                      rounded-2xl
                      font-semibold text-sm
                      transition-all duration-300 ease-out
                      transform hover:scale-105 hover:-translate-y-1
                      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                      min-w-[140px]
                      ${
                        activeCategory === category 
                        ? "bg-gradient-to-r from-primary to-blue-600 text-white shadow-xl shadow-primary/25" 
                        : "bg-card hover:bg-gradient-to-r hover:from-primary/10 hover:to-blue-600/10 text-card-foreground border border-border hover:border-primary/30 shadow-md hover:shadow-lg"
                      }
                    `}
                    onClick={() => handleCategoryClick(category)}
                    style={{
                      animationDelay: `${index * 100}ms`
                    }}
                  >
                    {/* Background gradient overlay */}
                    <div className={`
                      absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300
                      ${activeCategory !== category ? 'bg-gradient-to-r from-primary/5 to-purple-500/5' : ''}
                    `}></div>
                    
                    {/* Content */}
                    <div className="relative flex items-center justify-center gap-2">
                      {getCategoryIcon(category)}
                      <span className="capitalize font-medium">
                        {formatCategoryName(category)}
                      </span>
                    </div>

                    {/* Active indicator */}
                    {activeCategory === category && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-white rounded-full"></div>
                    )}

                    {/* Hover shimmer effect */}
                    <div className="absolute inset-0 rounded-2xl overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom decoration */}
          <div className="flex justify-center mt-6">
            <div className="flex items-center gap-2">
              <div className="h-1 w-6 bg-gradient-to-r from-primary to-purple-500 rounded-full"></div>
              <div className="h-1 w-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
              <div className="h-1 w-6 bg-gradient-to-r from-pink-500 to-primary rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryBanner;
