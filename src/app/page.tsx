import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import PopularProducts from "@/components/PopularProducts";
import FeaturedCategories from "@/components/FeaturedCategories";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <HeroSection />
        <FeaturedCategories />
        <PopularProducts />
      </main>
      <Footer />
    </>
  );
}
