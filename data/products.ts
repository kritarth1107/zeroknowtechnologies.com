export type ProductStatus = "live" | "sunset" | "next";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: ProductStatus;
  href?: string;
  logo?: string;
  tags?: string[];
};

export const products: Product[] = [
  {
    id: "mahaaan",
    name: "Mahaaan",
    tagline: "A Zeroknow product.",
    description:
      "Mahaaan is part of the Zeroknow portfolio. A public description of the product was not available when this page was written.",
    category: "Product",
    status: "live",
    href: "https://mahaaan.com",
  },
  {
    id: "bhoo",
    name: "Bhoo",
    tagline: "Fast land plot map viewer.",
    description:
      "Choose a district, then tehsil, RI and village, and the cadastral map is drawn. The villages on the site are in Chhattisgarh. Bhoo is an unofficial viewer of public cadastral map data. It is for viewing only and is not a legal document.",
    category: "Land maps",
    status: "live",
    href: "https://bhoo.co.in",
    logo: "/products/bhoo.svg",
    tags: ["Cadastral maps", "Chhattisgarh", "Viewing only"],
  },
  {
    id: "doqseal",
    name: "DoqSeal",
    tagline: "Document intelligence for organisations.",
    description:
      "A B2B product for diagnostic centres and operations teams. People created organisations and projects, uploaded PDFs and images, and an AI pipeline turned those files into structured data they could search and chat with. English and Hindi OCR were part of that pipeline. DoqSeal is closed and will not be revived.",
    category: "Document intelligence",
    status: "sunset",
    href: "https://doqseal.com",
    logo: "/products/doqseal.svg",
    tags: ["Diagnostic centres", "PDF & image extraction", "English & Hindi OCR"],
  },
  {
    id: "next",
    name: "More coming",
    tagline: "What we're building next.",
    description:
      "New products are in progress. Each one will be added here, with a name, a description and a link, when there is something public to share.",
    category: "Studio",
    status: "next",
  },
];

export const statusLabel: Record<ProductStatus, string> = {
  live: "Live",
  sunset: "Sunset",
  next: "Next",
};
