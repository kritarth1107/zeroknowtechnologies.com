import React from 'react';
import Link from 'next/link';
import { tickerItems } from '@/data/products';

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] py-[7px] px-3 border border-[var(--line-2)] rounded-full text-[var(--ink-2)]">
    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_0_3px_rgba(212,255,61,0.13),0_0_12px_var(--accent)]"></span>
    {children}
  </span>
);

const nav = [
  { href: '/#products', label: 'Products' },
  { href: '/#principles', label: 'Principles' },
  { href: '/#company', label: 'Company' },
];

export const Header = () => {
  return (
    <>
      <div className="border-b border-[var(--line)] overflow-hidden bg-[var(--bg)] h-9 flex items-center" aria-hidden="true">
        <div className="flex gap-12 whitespace-nowrap animate-tick font-mono text-[11.5px] text-[var(--ink-2)] tracking-[0.04em]">
          {[1, 2].map((copy) => (
            <span key={copy} className="inline-flex items-center gap-12">
              {tickerItems.map((item) => (
                <span key={`${copy}-${item}`} className="inline-flex items-center gap-12">
                  <i className="not-italic text-[var(--accent)]">◆</i>
                  {item.toUpperCase()}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <nav className="sticky top-0 z-60 bg-[rgba(10,11,10,0.82)] backdrop-blur-[14px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[68px] gap-3">
          <Link className="flex items-center gap-3 font-semibold tracking-[-0.02em] text-[18px] shrink-0" href="/">
            <img src="/0-logo.png" alt="" className="w-[32px] h-[32px] object-contain" />
            <div className="flex flex-col leading-[1.1]">
              <span>ZeroKnow</span>
              <span className="text-[11px] font-mono text-[var(--muted)] uppercase tracking-[0.08em] font-medium">Technologies</span>
            </div>
          </Link>
          <div className="hidden lg:flex gap-1 text-[14px]">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="px-3.5 py-2 rounded-lg text-[var(--ink-2)] transition-colors hover:bg-[var(--bg-3)] hover:text-[var(--ink)]">{item.label}</Link>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden sm:flex"><Chip>Product studio</Chip></span>
            <Link className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-all bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] hover:-translate-y-[1px] hover:shadow-[0_8px_24px_-8px_var(--accent)]" href="/#contact">
              Talk to us <span className="font-mono">↗</span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};
