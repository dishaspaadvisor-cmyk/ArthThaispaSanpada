import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/common/FloatingActions";
import PromoPopup from "@/components/common/PromoPopup";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Arth Thai Spa | Thai Massage & Wellness",
    template: "%s | Arth Thai Spa",
  },
  description:
    "A calm Thai spa frontend with massage therapies, offers, gallery, and easy call or WhatsApp booking links.",
  icons: {
    icon: "/logo2.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Navbar />
        <PromoPopup />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
