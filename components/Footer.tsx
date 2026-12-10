import React from 'react';
import Link from 'next/link';
import { company } from '@/data/company';
import { products, statusLabel } from '@/data/products';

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
              <img src="/0-logo.png" alt="" className="w-[32px] h-[32px] object-contain" />
              <div className="flex flex-col leading-[1.1]">
                <span>ZeroKnow</span>
                <span className="text-[11px] font-mono text-[var(--muted)] uppercase tracking-[0.08em] font-medium">Technologies</span>
              </div>
            </Link>
            <p className="text-[14px] leading-[1.6] text-[var(--ink-2)] max-w-[340px]">
              {company.legalName} is a product studio in {company.country}. We build privacy-first software and AI products.
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--muted)] mb-4.5 font-medium">Products</h5>
            <ul className="list-none flex flex-col gap-2.5">
              {products.map((product) => {
                const label = (
                  <>
                    {product.name}
                    {product.status !== 'live' && (
                      <span className="text-[10px] font-mono text-[var(--muted)] uppercase tracking-[0.05em]"> · {statusLabel(product.status)}</span>
                    )}
                  </>
                );
                const className = 'text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors';
                return (
                  <li key={product.id}>
                    {product.external && product.href ? (
                      <a href={product.href} className={className} target="_blank" rel="noopener noreferrer">{label}</a>
                    ) : (
                      <Link href="/#products" className={className}>{label}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--muted)] mb-4.5 font-medium">Company</h5>
            <ul className="list-none flex flex-col gap-2.5">
              <li><Link href="/#principles" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">Principles</Link></li>
              <li><Link href="/#company" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">Company</Link></li>
              <li><Link href="/#contact" className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--muted)] mb-4.5 font-medium">Reach us</h5>
            <ul className="list-none flex flex-col gap-2.5">
              <li><a href={`mailto:${company.emails.partners}`} className="text-[14px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors">{company.emails.partners}</a></li>
              <li>
                <span className="text-[14px] text-[var(--muted)] cursor-default flex items-center gap-2">
                  Press & partnerships <span className="text-[10px] font-mono opacity-50 uppercase tracking-[0.05em]">— Soon</span>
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
          <div>© 2026 ZEROKNOW TECHNOLOGIES PVT. LTD. · CIN: {company.cin}</div>
          <div className="flex flex-wrap gap-6">
            <span className="inline-flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--accent)] before:shadow-[0_0_8px_var(--accent)]">Built in India</span>
            <span className="inline-flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--accent)] before:shadow-[0_0_8px_var(--accent)]">Product studio</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
