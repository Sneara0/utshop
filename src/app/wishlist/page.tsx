import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WishlistContents from "@/components/WishlistContents";

export const metadata: Metadata = {
  title: "Wishlist | Utshop",
  description: "View products saved to your Utshop wishlist.",
};

export default function WishlistPage() {
  return (
    <>
      <Navbar />
      <WishlistContents />
      <Footer />
    </>
  );
}
