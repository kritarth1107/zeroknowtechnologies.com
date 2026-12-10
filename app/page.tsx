import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { company } from '@/data/company';
import { products } from '@/data/products';

const Eyebrow = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`font-mono text-[11px] tracking-[0.06em] uppercase text-[var(--muted)] inline-flex items-center gap-2 ${className}`}>
    <span className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full"></span>
    {children}
  </span>
);

function SectionHeading({
  index,
  label,
  note,
  children,
}: {
  index: string;
  label: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-20">
      <div>
        <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">{index} / {label}</span>
        <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">{note}</div>
      </div>
      <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">
        {children}
      </h2>
    </div>
  );
}

const facts = [
  { k: 'Company', v: 'Private', s: 'limited' },
  { k: 'Home', v: 'India', s: '' },
  { k: 'Model', v: 'Product', s: 'studio' },
  { k: 'Focus', v: 'Privacy', s: 'first', serif: true },
];

const principles = [
  {
    n: '/ 01 — PRIVACY',
    title: <>Privacy is part of the <span className="font-serif italic font-light">product</span>.</>,
    body: 'We build software that sits next to sensitive work: a shop’s books, a land record, a file someone handed over. That is a constraint on what we ship, not a line we add at the end.',
    foot: <>Said plainly<br />Collected on purpose<br />Not a footer promise</>,
    accent: true,
  },
  {
    n: '/ 02 — PRODUCTS',
    title: <>One company. Separate <span className="font-serif italic font-light">products</span>.</>,
    body: 'Zeroknow is a studio. Each product has its own name, its own site, and its own outcome. When something ends, we say so on this page.',
    foot: <>Own name, own site<br />Live means you can open it<br />Sunset means it is closed</>,
    accent: false,
  },
  {
    n: '/ 03 — PLACE',
    title: <>Made in <span className="font-serif italic font-light">India</span>.</>,
    body: 'The company is incorporated in India. The products start from work people do here: billing a counter, reading a village map, the paperwork of an Indian business.',
    foot: <>Private limited company<br />Products for Indian workflows<br />Written from here</>,
    accent: false,
  },
];

export default function HomePage() {
  return (
    <>
      <Header />

      <header id="top" className="relative pt-20 pb-10 border-b border-[var(--line)]">
        <div className="hero-grid-bg absolute inset-0 opacity-60 pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
          <div className="flex gap-3 items-center mb-12">
            <Eyebrow>Zeroknow · product studio · India</Eyebrow>
          </div>
          <h1 className="text-[clamp(56px,11vw,184px)] leading-[0.86] tracking-[-0.05em] font-medium ml-[-6px]">
            <span className="block">A product</span>
            <span className="block font-serif italic font-light tracking-[-0.03em] pb-[0.28em]">company.</span>
            <span className="block"><span className="text-stroke">Privacy</span> <span className="text-[var(--accent)]">first</span>.</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 mt-20 items-end">
            <div>
              <p className="text-[22px] leading-[1.4] text-[var(--ink-2)] max-w-[520px] tracking-[-0.015em]">
                We build <b className="text-[var(--ink)] font-medium">privacy-first software and AI products</b>. Each one stands on its own. This page is the studio.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-7">
                <a className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-all bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] hover:-translate-y-[1px] hover:shadow-[0_8px_24px_-8px_var(--accent)]" href="#products">
                  See the products <span className="font-mono">→</span>
                </a>
                <a className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-colors bg-transparent text-[var(--ink)] border border-[var(--line-3)] hover:bg-[var(--bg-3)]" href="#principles">
                  How we build
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 border-t border-l border-[var(--line-2)]">
              {facts.map((fact) => (
                <div key={fact.k} className="p-5 lg:p-6 border-r border-b border-[var(--line-2)] relative">
                  <div className="font-mono text-[10px] text-[var(--muted)] tracking-[0.10em] uppercase mb-2.5">{fact.k}</div>
                  <div className="text-[28px] tracking-[-0.025em] font-medium">
                    {fact.serif ? (
                      <>{fact.v}{fact.s ? <span className="font-serif lowercase"> {fact.s}</span> : null}</>
                    ) : (
                      <>{fact.v}{fact.s ? <small className="font-mono text-[12px] text-[var(--muted)] font-normal ml-1">{fact.s}</small> : null}</>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-24 py-6 border-t border-[var(--line)] flex flex-col lg:flex-row items-start lg:items-center gap-8">
            <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.12em] uppercase shrink-0">The portfolio ⟶</span>
            <div className="flex gap-2.5 flex-wrap">
              {products.map((product) => (
                <a
                  key={product.id}
                  href={product.href ?? '#products'}
                  className="px-3.5 py-2 border border-[var(--line-2)] rounded-full font-mono text-[12px] text-[var(--ink-2)] tracking-[0.02em] hover:border-[var(--line-3)] hover:text-[var(--ink)]"
                  {...(product.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {product.name}
                  {product.status === 'sunset' ? ' · sunset' : ''}
                  {product.status === 'upcoming' ? ' · soon' : ''}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section id="products" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHeading index="02" label="Products" note="[ one entry, one product ]">
            What exists <span className="font-serif italic font-light">today</span>.<br />
            And what we <span className="text-[var(--accent)]">closed</span>.
          </SectionHeading>

          <div className="grid grid-cols-12 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <div className="py-20 border-b border-[var(--line)] overflow-hidden bg-[var(--bg)]" aria-hidden="true">
        <div className="flex gap-16 whitespace-nowrap animate-tick-fast font-serif font-light text-[clamp(60px,10vw,144px)] leading-none tracking-[-0.04em] text-[var(--ink)]">
          {[1, 2].map((copy) => (
            <span key={copy} className="inline-flex gap-16 items-center">
              Privacy-first <span className="inline-block w-[18px] h-[18px] bg-[var(--accent)] rounded-full shrink-0"></span> product studio <b className="font-sans font-medium text-[var(--accent)] tracking-[-0.04em]">—</b> Built in India <span className="inline-block w-[18px] h-[18px] bg-[var(--accent)] rounded-full shrink-0"></span> Own the outcome <b className="font-sans font-medium text-[var(--accent)] tracking-[-0.04em]">—</b>
            </span>
          ))}
        </div>
      </div>

      <section id="principles" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHeading index="03" label="Principles" note="[ how we build ]">
            How we <span className="font-serif italic font-light">actually</span><br />
            keep our <span className="text-[var(--accent)]">word</span>.
          </SectionHeading>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {principles.map((item) => (
              <div
                key={item.n}
                className={
                  item.accent
                    ? 'bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] rounded-[18px] py-10 px-9 min-h-[440px] flex flex-col justify-between relative overflow-hidden'
                    : 'bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[440px] flex flex-col justify-between relative overflow-hidden'
                }
              >
                <div className={`font-mono text-[11px] tracking-[0.08em] mb-auto ${item.accent ? 'text-[rgba(10,11,10,0.66)]' : 'text-[var(--muted)]'}`}>{item.n}</div>
                <div>
                  <h3 className="text-[36px] tracking-[-0.03em] font-medium leading-[1.04] mt-[60px] mb-3.5">{item.title}</h3>
                  <p className={`text-[14.5px] leading-[1.55] mb-6 ${item.accent ? 'text-[rgba(10,11,10,0.8)]' : 'text-[var(--ink-2)]'}`}>{item.body}</p>
                </div>
                <div className={`font-mono text-[11px] leading-[1.7] tracking-[0.02em] pt-4 border-t ${item.accent ? 'text-[rgba(10,11,10,0.66)] border-[rgba(10,11,10,0.13)]' : 'text-[var(--muted)] border-[var(--line-2)]'}`}>
                  {item.foot}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="company" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <SectionHeading index="04" label="Company" note="[ the legal entity ]">
            The company <span className="font-serif italic font-light">behind</span><br />
            the <span className="text-[var(--accent)]">products</span>.
          </SectionHeading>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <ul className="list-none border-t border-[var(--line-2)]">
              {[
                { n: '→ 01', title: 'Legal name', desc: company.legalName },
                { n: '→ 02', title: 'Where', desc: `${company.country}. Incorporated here, and building products for work done here.` },
                { n: '→ 03', title: 'CIN', desc: company.cin },
                { n: '→ 04', title: 'What the company does', desc: 'It is the studio behind the products on this page. Mahajaan and Bhoo are live. DoqSeal is closed. New products will be added here when they are real.' },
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
              <h3 className="text-[32px] tracking-[-0.025em] font-medium leading-[1.1] mb-5">The company and the products are the same people.</h3>
              <p className="text-[15px] leading-[1.6] text-[var(--ink-2)] mb-7">
                Zeroknow does not sell a single platform under a rotating name. When a product is live, its site is linked above. When a product is over, it stays on this page marked sunset.
              </p>
              <a className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-all bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] hover:-translate-y-[1px]" href="#contact">
                Contact the company <span className="font-mono">→</span>
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section id="contact" className="py-[160px] text-center relative border-b border-[var(--line)] before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_50%_50%,rgba(212,255,61,0.08)_0%,transparent_60%)] before:pointer-events-none">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
          <Eyebrow className="mb-8">[ 05 / Get in touch ]</Eyebrow>
          <h2 className="text-[clamp(56px,8vw,128px)] leading-[0.92] tracking-[-0.045em] font-medium max-w-[1200px] mx-auto mb-14">
            Write to the<br />
            <span className="font-serif italic font-light">studio</span>.
          </h2>
          <div className="inline-flex flex-col items-center gap-4.5 py-9 px-6 sm:px-14 border border-[var(--line-3)] rounded-[14px] bg-[var(--bg-2)] max-w-full">
            <span className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--muted)]">— Write to us</span>
            <a className="text-[clamp(20px,4vw,34px)] font-medium tracking-[-0.025em] text-[var(--accent)] hover:underline underline-offset-[6px]" href={`mailto:${company.emails.hello}`}>
              {company.emails.hello.split('@')[0]}@<wbr />{company.emails.hello.split('@')[1]}
            </a>
            <span className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--ink-2)] mt-1">Products · partnerships · press</span>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
