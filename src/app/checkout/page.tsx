import type { Metadata } from "next";
import CheckoutContents from "@/components/CheckoutContents";

export const metadata: Metadata = {
  title: "Checkout | Utshop",
  description: "Enter delivery and payment details to complete your Utshop order.",
};

export default function CheckoutPage() {
  return <CheckoutContents />;
}
