import type { Metadata } from "next";
import WishlistContents from "@/components/WishlistContents";

export const metadata: Metadata = {
  title: "Wishlist | Utshop",
  description: "View products saved to your Utshop wishlist.",
};

export default function WishlistPage() {
  return <WishlistContents />;
}
