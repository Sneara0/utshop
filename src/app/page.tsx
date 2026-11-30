import HeroSection from "@/components/HeroSection";
import BestSellingProducts from "@/components/BestSellingProducts";
import PromotionalBanners from "@/components/PromotionalBanners";
import CategoryProductShowcase from "@/components/CategoryProductShowcase";
import PopularProducts from "@/components/PopularProducts";
import NewArrivals from "@/components/NewArrivals";
import FeaturedCategories from "@/components/FeaturedCategories";
import AuthorizedBrands from "@/components/AuthorizedBrands";
import ProductPaymentChannels from "@/components/ProductPaymentChannels";

export default function Home() {
  return (
    <>
    
      <main className="min-h-screen bg-white">
        <HeroSection />
        
        <FeaturedCategories />
        <NewArrivals />
        <BestSellingProducts />
        <PromotionalBanners />
        <CategoryProductShowcase />
        <PopularProducts />
        <AuthorizedBrands />
        <ProductPaymentChannels />
      </main>
     
    </>
  );
}
