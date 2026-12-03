import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import { WishlistProvider } from "@/components/WishlistProvider";
import GsapProvider from "@/components/shared/GsapProvider";
import SmoothScrollProvider from "@/components/shared/SmoothScrollProvider";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppChat from "@/components/WhatsAppChat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Utshop",
  description: "Utshop is a modern and user-friendly e-commerce platform that offers a wide range of products, including electronics, fashion, home goods, and more. With a focus on providing an exceptional shopping experience, Utshop features a sleek design, intuitive navigation, and secure payment options. Whether you're looking for the latest gadgets or stylish apparel, Utshop has something for everyone.",
  icons: {
    icon: "/imges/icon-512x512.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <WishlistProvider>
            <GsapProvider>
              <SmoothScrollProvider>
                <Navbar/>
                {children}
                <Footer/>
                <WhatsAppChat/>
                </SmoothScrollProvider>
            </GsapProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
