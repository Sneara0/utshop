import type { Metadata } from "next";
import AccountContents from "@/components/AccountContents";

export const metadata: Metadata = {
  title: "Login or Register | Utshop",
  description: "Sign in or create your Utshop account.",
};

export default function AccountPage() {
  return <AccountContents />;
}
