import Image from "next/image";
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
        <section className="ut-orvibo-banner" aria-label="ORVIBO Smart Home and Office">
          <Image
            src="/banners/orvibo-smart-home-office.png"
            alt="ORVIBO Smart Home & Office"
            width={1232}
            height={347}
            sizes="(max-width: 560px) calc(100vw - 24px), (max-width: 1320px) calc(100vw - 40px), 1280px"
          />
        </section>
        <AuthorizedBrands />
        <ProductPaymentChannels />
      </main>
     
    </>
  );
}
