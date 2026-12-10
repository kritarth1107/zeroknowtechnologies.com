import React from 'react';
import { statusLabel, type Product } from '@/data/products';

const statusClass: Record<Product['status'], string> = {
  live: 'text-[var(--accent)]',
  sunset: 'text-[var(--warn)]',
  upcoming: 'text-[var(--muted)]',
};

const dotClass: Record<Product['status'], string> = {
  live: 'bg-[var(--accent)] shadow-[0_0_0_3px_rgba(212,255,61,0.13)] animate-pulse-custom',
  sunset: 'bg-[var(--warn)]',
  upcoming: 'bg-[var(--muted)]',
};

export function ProductCard({ product }: { product: Product }) {
  const className = `col-span-12 lg:col-span-6 bg-[var(--bg-2)] border rounded-[18px] min-h-[380px] flex flex-col transition-all duration-200 hover:border-[var(--line-3)] hover:-translate-y-0.5 group ${
    product.status === 'upcoming' ? 'border-dashed border-[var(--line-3)]' : 'border-[var(--line)]'
  }`;

  const inner = (
    <>
      <div className="flex justify-between items-start gap-4 mb-8">
        <span className="font-mono text-[12px] text-[var(--muted)] tracking-[0.08em]">[ {product.category} ]</span>
        <span className={`font-mono text-[11px] tracking-[0.06em] uppercase inline-flex items-center gap-2 shrink-0 ${statusClass[product.status]}`}>
          <span className={`w-[7px] h-[7px] rounded-full ${dotClass[product.status]}`}></span>
          {statusLabel(product.status)}
        </span>
      </div>

      <div className="mb-6">
        {product.logo && product.logoFrame === 'wordmark' ? (
          <span className="inline-flex items-center h-12 max-w-full px-3 rounded-lg bg-[var(--ink)]">
            <img src={product.logo} alt="" className="h-7 w-auto max-w-[200px] object-contain object-left" />
          </span>
        ) : product.logo ? (
          <img src={product.logo} alt="" className="h-12 w-12 rounded-xl object-cover" />
        ) : (
          <span className="h-12 w-12 rounded-xl border border-[var(--line-2)] grid place-items-center font-mono text-[14px] text-[var(--ink-2)]">
            {product.mark}
          </span>
        )}
      </div>

      <h3 className="text-[34px] tracking-[-0.03em] font-medium leading-[1.05] mb-3">{product.name}</h3>
      <p className="text-[16px] tracking-[-0.015em] text-[var(--ink)] leading-[1.4] mb-3">{product.tagline}</p>
      <p className="text-[15px] leading-[1.55] text-[var(--ink-2)]">{product.description}</p>

      <div className="mt-auto pt-8 flex items-center justify-between gap-4">
        <span className="font-mono text-[12px] tracking-[0.04em] text-[var(--ink-2)]">{product.linkLabel}</span>
        <span className="w-[38px] h-[38px] border border-[var(--line-2)] rounded-full grid place-items-center text-[var(--ink-2)] font-mono transition-all duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--bg)] group-hover:border-[var(--accent)] group-hover:-rotate-45">
          {product.external ? '↗' : '→'}
        </span>
      </div>
    </>
  );

  if (!product.href) {
    return <article className={`${className} p-9`}>{inner}</article>;
  }

  return (
    <a
      href={product.href}
      className={`${className} p-9`}
      {...(product.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {inner}
    </a>
  );
}
