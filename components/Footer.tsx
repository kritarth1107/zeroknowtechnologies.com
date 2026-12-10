import React from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export const Footer = () => {
  return (
    <footer className="pt-20 pb-10 bg-[var(--bg)] border-t border-[var(--line)]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="font-sans font-medium text-[clamp(80px,16vw,260px)] leading-[0.85] tracking-[-0.06em] mb-12 text-[var(--bg-3)] select-none">
          zero<span className="text-[var(--accent)]">know</span>.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8 lg:gap-16 mb-20">
          <div>
            <Link className="flex items-center gap-3 font-semibold tracking-[-0.02em] text-[18px] mb-6" href="/">
              <Image src="/0-logo.png" alt="Zeroknow" width={32} height={32} className="w-[32px] h-[32px] object-contain" />
              <div className="flex flex-col leading-[1.1]">
                <span>ZeroKnow</span>
                <span className="text-[11px] font-mono text-[var(--muted)] uppercase tracking-[0.08em] font-medium">
                  Technologies
                </span>
              </div>
            </Link>
            <p className="text-[14px] leading-[1.6] text-[var(--ink-2)] max-w-[340px]">
              Zeroknow is a product company in India. We build privacy-first software and AI products for businesses
              and people.
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--muted)] mb-4.5 font-medium">
              Products
            </h5>
            <ul className="list-none flex flex-col gap-2.5">
              {products.map((product) => (
                <li key={product.id}>
                  <a
                    href={product.href ?? `#${product.id}`}
                    {...(product.href
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
                  >
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--muted)] mb-4.5 font-medium">
              Company
            </h5>
            <ul className="list-none flex flex-col gap-2.5">
              <li>
                <a href="#areas" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">
                  What we build
                </a>
              </li>
              <li>
                <a href="#audience" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">
                  Who it&apos;s for
                </a>
              </li>
              <li>
                <a href="#build" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">
                  How we build
                </a>
              </li>
              <li>
                <a href="#technology" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">
                  Technology
                </a>
              </li>
              <li>
                <a href="#company" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">
                  Company
                </a>
              </li>
              <li>
                <a href="#faq" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--muted)] mb-4.5 font-medium">
              Reach us
            </h5>
            <ul className="list-none flex flex-col gap-2.5">
              <li>
                <a
                  href="mailto:hello@zeroknowtechnologies.com"
                  className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
                >
                  hello@zeroknowtechnologies.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:partners@zeroknowtechnologies.com"
                  className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
                >
                  partners@zeroknowtechnologies.com
                </a>
              </li>
              <li>
                <span className="text-[14px] text-[var(--muted)] cursor-default flex items-center gap-2">
                  Press & partnerships{" "}
                  <span className="text-[10px] font-mono opacity-50 uppercase tracking-[0.05em]">— Soon</span>
                </span>
              </li>
              <li>
                <span className="text-[14px] text-[var(--muted)] cursor-default flex items-center gap-2">
                  Careers <span className="text-[10px] font-mono opacity-50 uppercase tracking-[0.05em]">— Soon</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-6 border-t border-[var(--line)] font-mono text-[11px] text-[var(--muted)] tracking-[0.04em] gap-4">
          <div>© 2026 ZEROKNOW TECHNOLOGIES PVT. LTD. · CIN: U62090CT2026PTC020346</div>
          <div className="flex flex-wrap gap-6">
            <span className="inline-flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--accent)] before:shadow-[0_0_8px_var(--accent)]">
              Built in India
            </span>
            <span className="inline-flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--accent)] before:shadow-[0_0_8px_var(--accent)]">
              Product company
            </span>
            <span className="inline-flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--accent)] before:shadow-[0_0_8px_var(--accent)]">
              Privacy-first
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
