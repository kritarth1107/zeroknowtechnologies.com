import React from "react";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { products, statusLabel, type Product, type ProductStatus } from "@/data/products";

const Eyebrow = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span
    className={`font-mono text-[11px] tracking-[0.06em] uppercase text-[var(--muted)] inline-flex items-center gap-2 ${className}`}
  >
    <span className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full"></span>
    {children}
  </span>
);

const statusClass: Record<ProductStatus, string> = {
  live: "text-[var(--accent)] border-[var(--accent)]",
  next: "text-[var(--muted)] border-[var(--line-3)]",
};

const dotClass: Record<ProductStatus, string> = {
  live: "bg-[var(--accent)] shadow-[0_0_0_3px_rgba(212,255,61,0.13)] animate-pulse-custom",
  next: "bg-[var(--muted)]",
};

function hostOf(href: string) {
  return href.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function ProductMark({ product }: { product: Product }) {
  if (product.logo) {
    return (
      <Image
        src={product.logo}
        alt=""
        width={product.id === "doqseal" ? 176 : 40}
        height={40}
        className={
          product.id === "doqseal"
            ? "h-8 w-auto max-w-[180px] object-contain object-left"
            : "w-10 h-10 rounded-[10px] object-cover"
        }
      />
    );
  }

  return (
    <span className="w-10 h-10 rounded-[10px] border border-[var(--line-2)] grid place-items-center font-mono text-[13px] text-[var(--ink-2)]">
      {product.status === "next" ? "+" : product.name.slice(0, 1)}
    </span>
  );
}

function ProductCard({ product }: { product: Product }) {
  const cardClass = [
    "col-span-12 lg:col-span-6 border rounded-[18px] p-8 lg:p-9 min-h-[380px] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 group",
    product.status === "next"
      ? "border-dashed border-[var(--line-3)] bg-transparent"
      : "bg-[var(--bg-2)] border-[var(--line)] hover:border-[var(--line-3)]",
  ].join(" ");

  const body = (
    <>
      <div>
        <div className="flex justify-between items-start gap-4 mb-8">
          <div className="flex items-center gap-3 min-w-0">
            <ProductMark product={product} />
            <span className="font-mono text-[12px] text-[var(--muted)] tracking-[0.08em] uppercase truncate">
              [ {product.category} ]
            </span>
          </div>
          <span
            className={`shrink-0 font-mono text-[11px] tracking-[0.08em] uppercase inline-flex items-center gap-2 py-1 px-2.5 rounded-full border ${statusClass[product.status]}`}
          >
            <span className={`w-[7px] h-[7px] rounded-full ${dotClass[product.status]}`}></span>
            {statusLabel[product.status]}
          </span>
        </div>
        <h3 className="text-[34px] lg:text-[40px] tracking-[-0.03em] font-medium leading-[1.05] mb-3">{product.name}</h3>
        <p className="text-[17px] leading-[1.4] text-[var(--ink)] tracking-[-0.015em] mb-3">{product.tagline}</p>
        <p className="text-[15px] leading-[1.55] text-[var(--ink-2)] max-w-[520px]">{product.description}</p>
        {product.tags && product.tags.length > 0 ? (
          <div className="flex flex-wrap gap-2 mt-6">
            {product.tags.map((tag) => (
              <span key={tag} className="font-mono text-[11px] tracking-[0.02em] py-1 px-2.5 bg-[var(--bg-3)] rounded text-[var(--ink-2)]">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="mt-8 flex items-center justify-between gap-4">
        {product.href ? (
          <span className="font-mono text-[12px] tracking-[0.04em] text-[var(--ink-2)] group-hover:text-[var(--accent)] transition-colors">
            {hostOf(product.href)}
          </span>
        ) : (
          <span className="font-mono text-[12px] tracking-[0.04em] text-[var(--muted)]">Added when a product is public</span>
        )}
        <span className="w-[38px] h-[38px] border border-[var(--line-2)] rounded-full grid place-items-center text-[var(--ink-2)] font-mono transition-all duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--bg)] group-hover:border-[var(--accent)] group-hover:-rotate-45">
          {product.href ? "↗" : "·"}
        </span>
      </div>
    </>
  );

  if (product.href) {
    return (
      <a id={product.id} href={product.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
        {body}
      </a>
    );
  }

  return (
    <article id={product.id} className={cardClass}>
      {body}
    </article>
  );
}

function SectionHead({ num, kicker, children }: { num: string; kicker: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-16 lg:mb-20">
      <div>
        <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">
          {num}
        </span>
        <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">{kicker}</div>
      </div>
      <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">{children}</h2>
    </div>
  );
}

const faqs = [
  {
    q: "What is Zeroknow?",
    a: "Zeroknow is a product company in India. We build privacy-first software and AI products for businesses and people. Each product has its own name and its own site.",
  },
  {
    q: "What products does Zeroknow make?",
    a: "Mahajaan is retail ERP for Indian shops. Bhoo is a land plot map viewer. DoqSeal is document intelligence for organisations. More products are added to this page when they are public.",
  },
  {
    q: "What is Mahajaan?",
    a: "Mahajaan is an AI-powered retail ERP for kirana, electronics, and wholesale shops. It handles GST billing and POS, stock down to the IMEI, and party khata. You can ask Mahajaan AI in Hindi or English about sales, dues, and daily summaries. It is at mahajaan.com.",
  },
  {
    q: "What is Bhoo?",
    a: "Bhoo is a fast land plot map viewer. Choose a district, tehsil, RI and village and the cadastral map is drawn. The villages on the site are in Chhattisgarh. Bhoo is an unofficial viewer of public cadastral map data. It is for viewing only and is not a legal document. It is at bhoo.co.in.",
  },
  {
    q: "What is DoqSeal?",
    a: "DoqSeal is document intelligence for organisations, including diagnostic centres and operations teams. People create organisations and projects, upload PDFs and images, and an AI pipeline turns those files into structured data they can search and chat with. English and Hindi OCR are part of that pipeline. It is at doqseal.com.",
  },
  {
    q: "Who are these products for?",
    a: "Mahajaan is for Indian retailers and shops, including kirana, electronics, pharmacy, textile, hardware, and wholesale. Bhoo is for people who want to view a public land plot map. DoqSeal is for organisations that handle documents.",
  },
  {
    q: "Do the products work in Hindi and English?",
    a: "Mahajaan AI answers in Hindi or English. DoqSeal’s extraction pipeline includes English and Hindi OCR. Bhoo can show English names beside Hindi village and plot names where the site has them.",
  },
  {
    q: "How do I contact Zeroknow?",
    a: "Email hello@zeroknowtechnologies.com. For partnerships, email partners@zeroknowtechnologies.com.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Zeroknow Technologies",
  url: "https://zeroknowtechnologies.com",
  logo: "https://zeroknowtechnologies.com/0-logo.png",
  email: "hello@zeroknowtechnologies.com",
  areaServed: "IN",
  description:
    "Zeroknow is a product company in India. We build privacy-first software and AI products: Mahajaan retail ERP for shops, Bhoo land plot maps, and DoqSeal document intelligence.",
  owns: [
    {
      "@type": "SoftwareApplication",
      name: "Mahajaan",
      url: "https://mahajaan.com",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "AI-powered retail ERP for Indian shops. GST billing and POS, stock down to the IMEI, party khata, and AI in Hindi or English.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Bhoo",
      url: "https://bhoo.co.in",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      description:
        "Fast land plot map viewer for public cadastral maps in Chhattisgarh. For viewing only, and not a legal document.",
    },
    {
      "@type": "SoftwareApplication",
      name: "DoqSeal",
      url: "https://doqseal.com",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Document intelligence for organisations. Upload PDFs and images, extract structured data, and search or chat with it. English and Hindi OCR.",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <Header />

      <header className="relative pt-20 pb-10 border-b border-[var(--line)]">
        <div className="hero-grid-bg absolute inset-0 opacity-60 pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
          <div className="flex gap-3 items-center mb-12">
            <Eyebrow>Product company · India</Eyebrow>
          </div>
          <h1 className="text-[clamp(52px,9vw,148px)] leading-[0.86] tracking-[-0.05em] font-medium max-w-[1200px]">
            We build
            <br />
            <span className="font-serif italic font-light tracking-[-0.03em]">privacy-first</span>
            <br />
            software <span className="text-[var(--accent)]">& AI.</span>
          </h1>
          <p className="text-[22px] leading-[1.4] text-[var(--ink-2)] max-w-[640px] tracking-[-0.015em] mt-12">
            Zeroknow is a product company. We design{" "}
            <b className="text-[var(--ink)] font-medium">privacy-first software and AI products</b> for businesses and
            people in India, and we publish each one under its own name.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-7">
            <a
              className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-all bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] hover:-translate-y-[1px] hover:shadow-[0_8px_24px_-8px_var(--accent)]"
              href="#products"
            >
              See the products <span className="font-mono">→</span>
            </a>
            <a
              className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-colors bg-transparent text-[var(--ink)] border border-[var(--line-3)] hover:bg-[var(--bg-3)]"
              href="#build"
            >
              How we build
            </a>
          </div>

          <div className="mt-20 py-6 border-t border-[var(--line)] flex flex-col lg:flex-row items-start lg:items-center gap-8">
            <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.12em] uppercase shrink-0">
              The portfolio ⟶
            </span>
            <div className="flex gap-2.5 flex-wrap">
              {products.map((product) => (
                <a
                  key={product.id}
                  href={product.href ?? `#${product.id}`}
                  {...(product.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="px-3.5 py-2 border border-[var(--line-2)] rounded-full font-mono text-[12px] text-[var(--ink-2)] tracking-[0.02em] hover:border-[var(--line-3)] hover:text-[var(--ink)] transition-colors"
                >
                  {product.name}
                  {product.status === "next" ? <span className="text-[var(--muted)]"> · Next</span> : null}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section id="products" className="scroll-mt-24 py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHead num="02 / Products" kicker="[ three products · one company ]">
            A portfolio, <span className="font-serif italic font-light">with</span>
            <br />a public <span className="text-[var(--accent)]">name and link</span>.
          </SectionHead>
          <div className="grid grid-cols-12 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <div className="py-20 border-b border-[var(--line)] overflow-hidden bg-[var(--bg)]" aria-hidden="true">
        <div className="flex gap-16 whitespace-nowrap animate-tick-fast font-serif font-light text-[clamp(60px,10vw,144px)] leading-none tracking-[-0.04em] text-[var(--ink)]">
          {[1, 2].map((i) => (
            <span key={i} className="inline-flex gap-16 items-center">
              Privacy-first <span className="inline-block w-[18px] h-[18px] bg-[var(--accent)] rounded-full shrink-0"></span>{" "}
              built in India <b className="font-sans font-medium text-[var(--accent)] tracking-[-0.04em]">—</b> Hindi and English{" "}
              <span className="inline-block w-[18px] h-[18px] bg-[var(--accent)] rounded-full shrink-0"></span> independent products{" "}
              <b className="font-sans font-medium text-[var(--accent)] tracking-[-0.04em]">—</b>
            </span>
          ))}
        </div>
      </div>

      <section id="areas" className="scroll-mt-24 py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHead num="03 / What we build" kicker="[ three areas ]">
            Retail, land maps,
            <br />
            and <span className="text-[var(--accent)]">documents</span>.
          </SectionHead>
          <p className="text-[18px] leading-[1.55] text-[var(--ink-2)] max-w-[720px] mb-12">
            Zeroknow’s products sit in three areas: retail ERP for Indian shops, public land-plot maps, and document
            intelligence for organisations.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] rounded-[18px] py-10 px-9 min-h-[420px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[rgba(10,11,10,0.66)] tracking-[0.08em]">/ 01 — RETAIL ERP</div>
              <div>
                <h3 className="text-[32px] tracking-[-0.03em] font-medium leading-[1.05] mt-10 mb-3">Mahajaan</h3>
                <p className="text-[14.5px] leading-[1.55] text-[rgba(10,11,10,0.8)]">
                  AI-powered retail ERP for kirana, electronics, and wholesale shops. Bill at the counter with GST
                  invoices and POS, track stock down to the IMEI, and keep every party’s khata.
                </p>
              </div>
              <div className="font-mono text-[11px] text-[rgba(10,11,10,0.66)] leading-[1.7] tracking-[0.02em] pt-4 border-t border-[rgba(10,11,10,0.13)]">
                GST billing and POS
                <br />
                Inventory, serial, and IMEI
                <br />
                Party khata
                <br />
                Ask in Hindi or English
              </div>
            </article>
            <article className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[420px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.08em]">/ 02 — LAND MAPS</div>
              <div>
                <h3 className="text-[32px] tracking-[-0.03em] font-medium leading-[1.05] mt-10 mb-3">Bhoo</h3>
                <p className="text-[14.5px] leading-[1.55] text-[var(--ink-2)]">
                  A fast viewer for public cadastral maps. Pick a district, tehsil, RI and village in Chhattisgarh and
                  the plot map is drawn. For viewing only, and not a legal document.
                </p>
              </div>
              <div className="font-mono text-[11px] text-[var(--muted)] leading-[1.7] tracking-[0.02em] pt-4 border-t border-[var(--line-2)]">
                Cadastral plot maps
                <br />
                District, tehsil, RI, village
                <br />
                Unofficial public data
                <br />
                Viewing only
              </div>
            </article>
            <article className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[420px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.08em]">/ 03 — DOCUMENTS</div>
              <div>
                <h3 className="text-[32px] tracking-[-0.03em] font-medium leading-[1.05] mt-10 mb-3">DoqSeal</h3>
                <p className="text-[14.5px] leading-[1.55] text-[var(--ink-2)]">
                  Document intelligence for organisations, including diagnostic centres and operations teams. Upload
                  PDFs and images. An AI pipeline turns them into structured data you can search and chat with.
                </p>
              </div>
              <div className="font-mono text-[11px] text-[var(--muted)] leading-[1.7] tracking-[0.02em] pt-4 border-t border-[var(--line-2)]">
                Organisations and projects
                <br />
                PDF and image extraction
                <br />
                Search and chat
                <br />
                English and Hindi OCR
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="audience" className="scroll-mt-24 py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHead num="04 / Who it's for" kicker="[ shops · land maps · documents ]">
            Built for the people
            <br />
            <span className="font-serif italic font-light">holding</span> the{" "}
            <span className="text-[var(--accent)]">records</span>.
          </SectionHead>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1px] bg-[var(--line)] border border-[var(--line)]">
            {[
              {
                code: "SHOP",
                product: "Mahajaan",
                title: "Indian retailers and shops",
                desc: "Kirana, electronics, pharmacy, textile, hardware, and wholesale shops that bill customers, track stock, and keep a khata. Mahajaan is the retail ERP for that counter.",
                ex: "GST invoices · POS · IMEI · Party khata",
              },
              {
                code: "LAND",
                product: "Bhoo",
                title: "People looking up a plot",
                desc: "Anyone who wants to open a public cadastral map, find a village, and view its plots. Bhoo is for viewing. It is not a legal document and it is not a survey.",
                ex: "Chhattisgarh villages · Plot maps · Public data",
              },
              {
                code: "DOCS",
                product: "DoqSeal",
                title: "Organisations handling documents",
                desc: "Diagnostic centres, operations teams, and other organisations that upload PDFs and images and need those files as structured data they can search and chat with.",
                ex: "Projects · Extraction · English and Hindi OCR",
              },
            ].map((item) => (
              <div key={item.code} className="bg-[var(--bg)] p-8 lg:p-9 flex flex-col gap-5 min-h-[300px] justify-between">
                <div className="flex justify-between items-start gap-3">
                  <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.08em] py-1 px-2 border border-[var(--accent)] rounded">
                    {item.code}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted)]">{item.product}</span>
                </div>
                <div>
                  <h3 className="text-[26px] tracking-[-0.025em] font-medium leading-[1.1] mb-4">{item.title}</h3>
                  <p className="text-[14px] text-[var(--ink-2)] leading-[1.5]">{item.desc}</p>
                </div>
                <div className="font-mono text-[11px] text-[var(--muted)] pt-3.5 border-t border-dashed border-[var(--line-2)] tracking-[0.02em] leading-[1.6]">
                  → {item.ex}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="build" className="scroll-mt-24 py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHead num="05 / How we build" kicker="[ four habits ]">
            What we <span className="font-serif italic font-light">keep</span>
            <br />
            the same <span className="text-[var(--accent)]">every time</span>.
          </SectionHead>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] rounded-[18px] py-10 px-9 min-h-[320px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[rgba(10,11,10,0.66)] tracking-[0.08em]">/ 01 — PRIVACY</div>
              <div>
                <h3 className="text-[32px] tracking-[-0.03em] font-medium leading-[1.05] mt-8 mb-3">Privacy-first.</h3>
                <p className="text-[14.5px] leading-[1.55] text-[rgba(10,11,10,0.8)]">
                  GST invoices, a party khata, a plot view, and an uploaded medical or operations file are someone
                  else’s records. New products start from that constraint.
                </p>
              </div>
            </article>
            <article className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[320px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.08em]">/ 02 — LANGUAGE</div>
              <div>
                <h3 className="text-[32px] tracking-[-0.03em] font-medium leading-[1.05] mt-8 mb-3">
                  Hindi <span className="font-serif italic font-light">and</span> English.
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[var(--ink-2)]">
                  Mahajaan AI answers in Hindi or English. DoqSeal’s pipeline includes English and Hindi OCR. Bhoo
                  shows English names beside Hindi village and plot names where it has them.
                </p>
              </div>
            </article>
            <article className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[320px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.08em]">/ 03 — PLACE</div>
              <div>
                <h3 className="text-[32px] tracking-[-0.03em] font-medium leading-[1.05] mt-8 mb-3">
                  Built <span className="font-serif italic font-light">in</span> India.
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[var(--ink-2)]">
                  The products are made for Indian work: GST on a shop bill, cadastral maps for villages in
                  Chhattisgarh, and documents from Indian organisations.
                </p>
              </div>
            </article>
            <article className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[320px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.08em]">/ 04 — PRODUCTS</div>
              <div>
                <h3 className="text-[32px] tracking-[-0.03em] font-medium leading-[1.05] mt-8 mb-3">
                  Each product <span className="font-serif italic font-light">stands</span> alone.
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[var(--ink-2)]">
                  Mahajaan, Bhoo, and DoqSeal have their own sites, their own audiences, and their own jobs. A new
                  product joins this page when it has a public name and a link.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="technology" className="scroll-mt-24 py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHead num="06 / Technology" kicker="[ what the products actually use ]">
            AI, OCR, maps,
            <br />
            and <span className="text-[var(--accent)]">private records</span>.
          </SectionHead>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <ul className="list-none border-t border-[var(--line-2)]">
              {[
                {
                  n: "→ 01",
                  title: "AI",
                  desc: "Mahajaan AI answers questions about sales, dues, and daily summaries in Hindi or English. DoqSeal turns uploaded files into structured data and lets people search and chat with that knowledge.",
                },
                {
                  n: "→ 02",
                  title: "OCR",
                  desc: "DoqSeal’s extraction pipeline reads English and Hindi, including OCR on scanned pages, and writes structured fields from the document.",
                },
                {
                  n: "→ 03",
                  title: "Maps and GIS",
                  desc: "Bhoo draws cadastral plot maps from public land data. Search a village, then a plot number or an owner name. The map is for viewing, not a legal survey.",
                },
                {
                  n: "→ 04",
                  title: "Data privacy",
                  desc: "The products handle shop ledgers, plot views, and uploaded documents. Those records belong to a shop, a person, or an organisation, and the software is designed around that.",
                },
              ].map((item) => (
                <li key={item.n} className="py-7 border-b border-[var(--line)] grid grid-cols-[48px_1fr] gap-4 items-start">
                  <span className="font-mono text-[11px] text-[var(--accent)] pt-1.5 tracking-[0.06em]">{item.n}</span>
                  <span>
                    <h3 className="font-medium text-[18px] tracking-[-0.015em]">{item.title}</h3>
                    <span className="block text-[var(--ink-2)] text-[14.5px] leading-[1.55] mt-1.5">{item.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
            <aside className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] p-8 lg:p-10">
              <Eyebrow className="mb-6">In the products</Eyebrow>
              <h3 className="text-[32px] tracking-[-0.025em] font-medium leading-[1.1] mb-5">
                The same words as the product sites.
              </h3>
              <p className="text-[15px] leading-[1.6] text-[var(--ink-2)]">
                Mahajaan describes itself as retail ERP with GST billing, stock, khata, and AI in Hindi or English.
                Bhoo describes itself as an unofficial cadastral map viewer. DoqSeal is document intelligence with
                English and Hindi OCR. This page does not add numbers those products do not publish.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section id="company" className="scroll-mt-24 py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHead num="07 / Company" kicker="[ what zeroknow does ]">
            A product company
            <br />
            for <span className="font-serif italic font-light">India</span>.
          </SectionHead>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="flex flex-col gap-6 text-[16.5px] leading-[1.65] text-[var(--ink-2)]">
              <p>
                Zeroknow builds privacy-first software and AI products for Indian businesses and for people. Each
                product has its own audience and its own job.
              </p>
              <p>
                <b className="text-[var(--ink)] font-medium">Retail software.</b> Mahajaan is the retail ERP for
                kirana, electronics, and wholesale shops. A counter can raise a GST invoice, watch stock down to the
                IMEI, and keep a party khata of money to collect and money to pay. Shop staff can ask Mahajaan AI, in
                Hindi or English, about sales, dues, and the day.
              </p>
              <p>
                <b className="text-[var(--ink)] font-medium">Land records and maps.</b> Bhoo is a fast land plot map
                viewer. Choose a district, tehsil, RI and village and the cadastral map is drawn. The villages on the
                site are in Chhattisgarh. It is an unofficial viewer of public data, for viewing only, and it is not a
                legal document.
              </p>
              <p>
                <b className="text-[var(--ink)] font-medium">Document intelligence.</b> DoqSeal is for organisations
                that handle documents, including diagnostic centres and operations teams. People create organisations
                and projects, upload PDFs and images, and an AI pipeline turns those files into structured data they
                can search and chat with. English and Hindi OCR are part of that pipeline.
              </p>
              <p>
                Each product ships on its own site. When another product is ready to show in public, it is added here
                with a name, a description, and a link.
              </p>
            </div>
            <aside className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] p-8 lg:p-10 static lg:sticky lg:top-[100px]">
              <Eyebrow className="mb-6">The company</Eyebrow>
              <h3 className="text-[32px] tracking-[-0.025em] font-medium leading-[1.1] mb-5">
                One company. A portfolio of products.
              </h3>
              <p className="text-[15px] leading-[1.6] text-[var(--ink-2)]">
                Mahajaan, Bhoo, and DoqSeal are the products on this page. One is for a shop counter, one is for a
                land-plot map, and one is for documents. They stay independent, and they are built in India.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHead num="08 / FAQ" kicker="[ plain answers ]">
            Questions people
            <br />
            actually <span className="text-[var(--accent)]">ask</span>.
          </SectionHead>
          <div className="border-t border-[var(--line-2)] max-w-[980px]">
            {faqs.map((item) => (
              <details key={item.q} className="group border-b border-[var(--line)] py-6">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-6">
                  <h3 className="text-[22px] lg:text-[26px] tracking-[-0.025em] font-medium leading-[1.2]">{item.q}</h3>
                  <span className="font-mono text-[22px] text-[var(--muted)] leading-none mt-1 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[15.5px] leading-[1.6] text-[var(--ink-2)] max-w-[760px]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 py-[160px] text-center relative border-b border-[var(--line)] before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_50%_50%,rgba(212,255,61,0.08)_0%,transparent_60%)] before:pointer-events-none"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
          <Eyebrow className="mb-8">[ 09 / Get in touch ]</Eyebrow>
          <h2 className="text-[clamp(56px,8vw,128px)] leading-[0.92] tracking-[-0.045em] font-medium max-w-[1200px] mx-auto mb-14">
            Write to
            <br />
            <span className="font-serif italic font-light">Zeroknow</span>.
          </h2>
          <div className="inline-flex flex-col items-center gap-4 py-9 px-8 sm:px-14 border border-[var(--line-3)] rounded-[14px] bg-[var(--bg-2)] max-w-full">
            <span className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--muted)]">— Write to us</span>
            <a
              className="text-[clamp(18px,4.4vw,34px)] font-medium tracking-[-0.025em] text-[var(--accent)] hover:underline underline-offset-[6px]"
              href="mailto:hello@zeroknowtechnologies.com"
            >
              hello@<wbr />zeroknowtechnologies.com
            </a>
            <a
              className="font-mono text-[13px] tracking-[0.02em] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
              href="mailto:partners@zeroknowtechnologies.com"
            >
              partners@<wbr />zeroknowtechnologies.com
            </a>
            <span className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--ink-2)] mt-1">
              Products · partnerships
            </span>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
