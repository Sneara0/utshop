import type { Metadata } from "next";
import CartContents from "@/components/CartContents";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Shopping cart | Utshop",
  description: "Review products in your Utshop cart.",
};

export default function CartPage() {
  return (
    <>
      <Navbar />
      <CartContents />
      <Footer />
    </>
  );
}
