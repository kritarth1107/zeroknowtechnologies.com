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
  sunset: "text-[var(--warn)] border-[var(--warn)]",
  next: "text-[var(--muted)] border-[var(--line-3)]",
};

const dotClass: Record<ProductStatus, string> = {
  live: "bg-[var(--accent)] shadow-[0_0_0_3px_rgba(212,255,61,0.13)] animate-pulse-custom",
  sunset: "bg-[var(--warn)]",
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
    "col-span-12 lg:col-span-6 bg-[var(--bg-2)] border rounded-[18px] p-8 lg:p-9 min-h-[380px] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 group",
    product.status === "sunset"
      ? "border-[var(--line)] border-t-[var(--warn)]"
      : product.status === "next"
        ? "border-dashed border-[var(--line-3)] bg-transparent"
        : "border-[var(--line)] hover:border-[var(--line-3)]",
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
            {product.status === "sunset" ? "Former site · " : ""}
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
      <a
        id={product.id}
        href={product.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
      >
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

const facts = [
  { k: "Company", v: "Pvt.", s: "Ltd." },
  { k: "Based in", v: "India", s: "" },
  { k: "Builds", v: "Software", s: "& AI" },
  { k: "Kind", v: "Product", s: "studio", serif: true },
];

export default function HomePage() {
  return (
    <>
      <Header />

      <header className="relative pt-20 pb-10 border-b border-[var(--line)]">
        <div className="hero-grid-bg absolute inset-0 opacity-60 pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
          <div className="flex gap-3 items-center mb-12">
            <Eyebrow>Product studio · India</Eyebrow>
          </div>
          <h1 className="text-[clamp(52px,9vw,148px)] leading-[0.86] tracking-[-0.05em] font-medium">
            We build
            <br />
            <span className="font-serif italic font-light tracking-[-0.03em]">privacy-first</span>
            <br />
            software <span className="text-[var(--accent)]">& AI.</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 mt-20 items-end">
            <div>
              <p className="text-[22px] leading-[1.4] text-[var(--ink-2)] max-w-[540px] tracking-[-0.015em]">
                Zeroknow Technologies is a product company. We design and ship{" "}
                <b className="text-[var(--ink)] font-medium">privacy-first software and AI products</b>, and we keep
                each one labeled with its real status.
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
                  href="#principles"
                >
                  How we build
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 border-t border-l border-[var(--line-2)]">
              {facts.map((stat) => (
                <div key={stat.k} className="p-5 lg:p-6 border-r border-b border-[var(--line-2)] relative">
                  <div className="font-mono text-[10px] text-[var(--muted)] tracking-[0.10em] uppercase mb-2.5">{stat.k}</div>
                  <div className="text-[28px] tracking-[-0.025em] font-medium">
                    {stat.serif ? (
                      <>
                        {stat.v} <span className="font-serif lowercase">{stat.s}</span>
                      </>
                    ) : (
                      <>
                        {stat.v}
                        {stat.s ? (
                          <small className="font-mono text-[12px] text-[var(--muted)] font-normal ml-1">{stat.s}</small>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-24 py-6 border-t border-[var(--line)] flex flex-col lg:flex-row items-start lg:items-center gap-8">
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
                  {product.status === "sunset" ? <span className="text-[var(--warn)]"> · Sunset</span> : null}
                  {product.status === "next" ? <span className="text-[var(--muted)]"> · Next</span> : null}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section id="products" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-20">
            <div>
              <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">
                02 / Products
              </span>
              <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">[ one list · add an entry ]</div>
            </div>
            <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">
              A portfolio, <span className="font-serif italic font-light">with</span>
              <br />
              the status <span className="text-[var(--accent)]">written on it</span>.
            </h2>
          </div>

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
              Several products <span className="inline-block w-[18px] h-[18px] bg-[var(--accent)] rounded-full shrink-0"></span>{" "}
              one studio <b className="font-sans font-medium text-[var(--accent)] tracking-[-0.04em]">—</b> Privacy-first{" "}
              <span className="inline-block w-[18px] h-[18px] bg-[var(--accent)] rounded-full shrink-0"></span> built in India{" "}
              <b className="font-sans font-medium text-[var(--accent)] tracking-[-0.04em]">—</b>
            </span>
          ))}
        </div>
      </div>

      <section id="principles" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-20">
            <div>
              <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">
                03 / Principles
              </span>
              <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">[ how the studio builds ]</div>
            </div>
            <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">
              What we <span className="font-serif italic font-light">believe</span>,
              <br />
              and how we <span className="text-[var(--accent)]">ship</span>.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] rounded-[18px] py-10 px-9 min-h-[440px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[rgba(10,11,10,0.66)] tracking-[0.08em] mb-auto">/ 01 — PRIVACY</div>
              <div>
                <h3 className="text-[36px] tracking-[-0.03em] font-medium leading-[1.04] mt-[60px] mb-3.5">
                  Privacy is
                  <br />
                  the foundation.
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[rgba(10,11,10,0.8)]">
                  Sensitive information belongs to the people it is about. New products are designed around that
                  constraint, from the first version.
                </p>
              </div>
              <div className="font-mono text-[11px] text-[rgba(10,11,10,0.66)] leading-[1.7] tracking-[0.02em] pt-4 border-t border-[rgba(10,11,10,0.13)]">
                Privacy-first products
                <br />
                Care with personal data
                <br />
                Status said in public
              </div>
            </div>

            <div className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[440px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.08em] mb-auto">/ 02 — PRODUCTS</div>
              <div>
                <h3 className="text-[36px] tracking-[-0.03em] font-medium leading-[1.04] mt-[60px] mb-3.5">
                  Each product <span className="font-serif italic font-light">stands</span> alone.
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[var(--ink-2)]">
                  A name, an audience, and a public status. Live products link out. A closed product stays on the
                  record, marked sunset.
                </p>
              </div>
              <div className="font-mono text-[11px] text-[var(--muted)] leading-[1.7] tracking-[0.02em] pt-4 border-t border-[var(--line-2)]">
                One portfolio
                <br />
                Live and sunset, labeled
                <br />
                New work added as an entry
              </div>
            </div>

            <div className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[440px] flex flex-col justify-between">
              <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.08em] mb-auto">/ 03 — PLACE</div>
              <div>
                <h3 className="text-[36px] tracking-[-0.03em] font-medium leading-[1.04] mt-[60px] mb-3.5">
                  Built <span className="font-serif italic font-light">in</span> India.
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[var(--ink-2)]">
                  Zeroknow Technologies Private Limited is an Indian company. The studio builds from here, and the
                  products are published under that name.
                </p>
              </div>
              <div className="font-mono text-[11px] text-[var(--muted)] leading-[1.7] tracking-[0.02em] pt-4 border-t border-[var(--line-2)]">
                Private limited company
                <br />
                India
                <br />
                One legal entity
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="company" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-20">
            <div>
              <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">
                04 / Company
              </span>
              <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">[ the legal entity ]</div>
            </div>
            <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">
              Zeroknow Technologies
              <br />
              <span className="font-serif italic font-light">Private Limited</span>.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <ul className="list-none border-t border-[var(--line-2)]">
              {[
                { n: "→ 01", title: "Legal name", desc: "Zeroknow Technologies Private Limited." },
                { n: "→ 02", title: "Home", desc: "India." },
                { n: "→ 03", title: "CIN", desc: "U62090CT2026PTC020346" },
                {
                  n: "→ 04",
                  title: "What we do",
                  desc: "A product studio for privacy-first software and AI products. The portfolio on this site is the public list.",
                },
              ].map((item) => (
                <li key={item.n} className="py-7 border-b border-[var(--line)] grid grid-cols-[48px_1fr] gap-4 items-start">
                  <span className="font-mono text-[11px] text-[var(--accent)] pt-1.5 tracking-[0.06em]">{item.n}</span>
                  <span>
                    <b className="font-medium text-[18px] tracking-[-0.015em]">{item.title}</b>
                    <span className="block text-[var(--ink-2)] text-[14.5px] leading-[1.55] mt-1.5">{item.desc}</span>
                  </span>
                </li>
              ))}
            </ul>

            <aside className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] p-8 lg:p-10 static lg:sticky lg:top-[100px]">
              <Eyebrow className="mb-6">The studio</Eyebrow>
              <h3 className="text-[32px] tracking-[-0.025em] font-medium leading-[1.1] mb-5">
                One company. A portfolio of products.
              </h3>
              <p className="text-[15px] leading-[1.6] text-[var(--ink-2)]">
                Mahajaan and Bhoo are listed as live. DoqSeal is sunset: it has been shut down and will not be revived.
                Work that is still private stays off this page until there is a name and a link to publish.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="py-[160px] text-center relative border-b border-[var(--line)] before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_50%_50%,rgba(212,255,61,0.08)_0%,transparent_60%)] before:pointer-events-none"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
          <Eyebrow className="mb-8">[ 05 / Get in touch ]</Eyebrow>
          <h2 className="text-[clamp(56px,8vw,128px)] leading-[0.92] tracking-[-0.045em] font-medium max-w-[1200px] mx-auto mb-14">
            Write to the
            <br />
            <span className="font-serif italic font-light">studio</span>.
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
