import type { NavItem } from "@/types";

export const siteConfig = {
  name: "Arth Thai Spa",
  tagline: "Traditional Thai massage, modern calm",
  phoneDisplay: "+91 8692884055",
  phoneHref: "tel:+918692884055",
  whatsappDisplay: "+91 8591078771",
  whatsappHref:
    "https://wa.me/918591078771?text=Hello%20Arth%20Thai%20Spa%2C%20I%20would%20like%20to%20book%20a%20massage.",
  email: "arththaispa@gmail.com",
  address: "Plot No 6, 3B, Shop no 4, opp. Plam beach road, Sector 13, Sanpada, Navi Mumbai, 400705",
  hours: "Mon - Sun: 10:00 AM - 9:00 PM",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Offers", href: "/offers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
