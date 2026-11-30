import type { Metadata } from "next";
import CartContents from "@/components/CartContents";

export const metadata: Metadata = {
  title: "Shopping cart | Utshop",
  description: "Review products in your Utshop cart.",
};

export default function CartPage() {
  return (
    <CartContents />
  );
}
