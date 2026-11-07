import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";
export const metadata: Metadata = { title: "Contact | Bao Minh" };
export default function Page() {
  return <ContactPage />;
}
