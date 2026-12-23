'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, CircleDollarSign, Headphones, Package, ShieldCheck, ShoppingCart, Truck } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import ProductCard from '@/components/product/ProductCard';

const BRANDS = [
  { name: 'Coca-Cola', src: '/brands/coca-cola.svg' },
  { name: 'NESCAFÉ', src: '/brands/nescafe.webp' },
  { name: 'Ferrero Rocher', src: '/brands/ferrero-rocher.webp' },
  { name: 'Red Bull', src: '/brands/red-bull.webp' },
  { name: 'nutella', src: '/brands/nutella.svg' },
  { name: 'Lavazza', src: '/brands/lavazza.webp' },
  { name: 'SNICKERS', src: '/brands/snickers.svg' },
  { name: 'kinder', src: '/brands/kinder.webp' },
  { name: "m&m's", src: '/brands/mms.svg' },
  { name: 'OREO', src: '/brands/oreo.webp' },
  { name: 'JACOBS', src: '/brands/jacobs.webp' },
];
const CATEGORIES = [
  { title: 'Beverages', sub: 'Soft drinks, energy, coffee & tea', q: 'Beverages' },
  { title: 'Confectionery', sub: 'Chocolate bars, sweets & gum', q: 'Confectionery' },
  { title: 'Snacks', sub: 'Crisps, biscuits & savoury snacks', q: 'Snacks' },
  { title: 'Packaged Food', sub: 'Pantry, dairy, frozen & cereals', q: 'Packaged Food' },
  { title: 'Personal Care', sub: 'Hair, skin, oral care & hygiene', q: 'Personal Care' },
  { title: 'Household', sub: 'Cleaning, laundry & home essentials', q: 'Household' },
];
const PRODUCTS = [
  { name: 'Ferrero Rocher T16 200g', image: 'https://images.unsplash.com/photo-1575377427642-087cf684f29d?auto=format&fit=crop&q=85&w=600' },
  { name: 'Lindt Lindor Milk 200g', image: 'https://images.unsplash.com/photo-1548907040-4d42c42c9f1b?auto=format&fit=crop&q=85&w=600' },
  { name: 'Lavazza Qualità Oro 250g', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=85&w=600' },
  { name: 'Milka Oreo 300g', image: 'https://images.unsplash.com/photo-1614088685112-0a760b71c8f3?auto=format&fit=crop&q=85&w=600' },
];
const WHY = [
  ['01', 'Built for FMCG wholesale', 'Case, pallet and truck tiers on every listing.'],
  ['02', 'Transparent pricing', 'Per-case prices in your currency, volume tiers up front.'],
  ['03', 'Reliable logistics', 'Consolidated shipping across Europe, tracked to the door.'],
  ['04', 'Dedicated account support', 'One team from quote to repeat orders.'],
  ['05', 'Secure transactions', 'Every order confirmed before you pay.'],
];

export default function HomePage() {
  const [products, setProducts] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  React.useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await apiFetch(`/products?limit=4&page=${page}&status=APPROVED&sort=popular`);
        if (res.ok) {
          const data = await res.json();
          setProducts(data.data || []);
          if (typeof data.totalPages === 'number') setTotalPages(data.totalPages);
        }
      } catch { /* homepage still renders its designed fallback */ }
      finally { setLoading(false); }
    })();
  }, [page]);

  return (
    <div className="bg-white text-[#17181c] font-sans">
      <section className="border-b border-[#ececed]">
        <div className="max-w-[1200px] mx-auto px-5 lg:px-8 py-3 grid grid-cols-2 md:grid-cols-4 gap-3 text-[11px] text-[#737478]">
          {['Verified wholesale supply', 'Case, pallet and truck pricing', 'Consolidated EU delivery', 'Dedicated account support'].map((item) => <span key={item} className="flex items-center gap-2"><CheckCircle2 size={13} className="text-[#c92f45]" />{item}</span>)}
        </div>
      </section>

      <main>
        <section className="max-w-[1200px] mx-auto px-5 lg:px-8 py-10 md:py-14 lg:py-16 grid lg:grid-cols-[1.05fr_.95fr] items-center gap-10 lg:gap-16">
          <div>
            <p className="text-[#c92f45] text-[10px] font-bold tracking-[.28em] uppercase mb-5">FMCG wholesale · Europe</p>
            <h1 className="font-serif text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.03] font-normal tracking-[-.025em] max-w-[570px]">Wholesale FMCG,<br />sourced at scale.</h1>
            <p className="mt-5 text-[13px] leading-6 text-[#77787c] max-w-[510px]">Beverages, snacks, confectionery, personal care and household brands — priced per case, pallet or truck, and shipped by Atlantis Distribution.</p>
            <div className="mt-5 grid grid-cols-2 gap-y-2 max-w-[430px] text-[11px] text-[#45464a]"><span>— Sold & shipped by Atlantis</span><span>— Case, pallet & truck pricing</span><span>— Confirmed before you pay</span><span>— Delivery across Europe</span></div>
            <div className="mt-7 flex gap-3"><Link href="/categories" className="h-10 px-5 inline-flex items-center justify-center bg-[#17181c] text-white text-[11px] font-semibold rounded-[2px] no-underline hover:bg-[#c92f45] transition-colors">Start sourcing</Link><Link href="/contact" className="h-10 px-5 inline-flex items-center justify-center border border-[#17181c] text-[#17181c] text-[11px] font-semibold rounded-[2px] no-underline hover:bg-[#17181c] hover:text-white transition-colors">Request a quote</Link></div>
          </div>
          <div className="bg-[#f5f5f4] aspect-[1.18/1] flex items-center justify-center overflow-hidden"><img src="/hero/1.png" alt="Atlantis wholesale logistics and FMCG delivery" className="w-full h-full object-cover" /></div>
        </section>

        <section className="border-y border-[#ececed]"><div className="max-w-[1200px] mx-auto px-5 lg:px-8 py-5"><p className="text-[9px] text-[#999a9d] mb-3">Global FMCG brands we source</p><div className="flex items-center justify-between gap-3 sm:gap-4 overflow-hidden">{BRANDS.map((brand) => <div key={brand.name} className="shrink-0 w-[76px] sm:w-[88px] h-[38px] flex items-center justify-center"><img src={brand.src} alt={brand.name} title={brand.name} className="max-w-[72px] sm:max-w-[82px] max-h-[30px] w-auto h-auto object-contain" /></div>)}</div></div></section>

        <section className="max-w-[1200px] mx-auto px-5 lg:px-8 py-10 md:py-14"><div className="flex items-end justify-between mb-5"><div><p className="text-[#c92f45] text-[9px] font-bold tracking-[.25em] uppercase mb-2">Shop by department</p><h2 className="font-serif text-[26px] sm:text-[30px] font-normal">Top FMCG categories for your business</h2></div><Link href="/categories" className="hidden sm:flex text-[10px] text-[#c92f45] items-center gap-1 no-underline">View full catalog <ArrowRight size={12} /></Link></div><div className="grid grid-cols-2 md:grid-cols-3 gap-3">{CATEGORIES.map((cat) => <Link key={cat.title} href={`/categories?category=${encodeURIComponent(cat.q)}`} className="relative border border-[#e8e8e8] min-h-[88px] p-4 sm:p-5 no-underline hover:border-[#c92f45] transition-colors after:absolute after:top-0 after:right-0 after:border-t-[20px] after:border-l-[20px] after:border-t-[#c92f45] after:border-l-transparent after:opacity-80"><h3 className="font-serif text-[15px] font-normal text-[#222327]">{cat.title}</h3><p className="text-[9px] text-[#96979a] mt-1">{cat.sub}</p><span className="text-[9px] font-semibold text-[#c92f45] mt-3 inline-block">Shop now ›</span></Link>)}</div></section>

        <section className="bg-[#fafafa] border-y border-[#f0f0f0]"><div className="max-w-[1200px] mx-auto px-5 lg:px-8 py-10 md:py-14"><div className="flex items-end justify-between mb-5"><div><p className="text-[#c92f45] text-[9px] font-bold tracking-[.25em] uppercase mb-2">In demand</p><h2 className="font-serif text-[26px] sm:text-[30px] font-normal">Popular wholesale products</h2></div><Link href="/categories" className="hidden sm:flex text-[10px] text-[#c92f45] items-center gap-1 no-underline">View all products <ArrowRight size={12} /></Link></div>{loading ? <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{[1,2,3,4].map(i => <div key={i} className="h-[250px] bg-white animate-pulse" />)}</div> : products.length ? <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{products.slice(0,4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div> : <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{PRODUCTS.map((p) => <div key={p.name} className="bg-white border border-[#e8e8e8] p-3"><div className="h-[150px] bg-[#f3f3f2] flex items-center justify-center"><img src={p.image} alt={p.name} className="w-full h-full object-contain mix-blend-multiply" /></div><h3 className="text-[11px] font-medium mt-3">{p.name}</h3><p className="text-[9px] text-[#999] mt-1">Case · pallet · truck</p><div className="flex justify-between items-center mt-4"><span className="text-[9px] text-[#c92f45]">Sign in for price</span><Link href="/auth/login" className="bg-[#17181c] text-white text-[9px] px-3 py-2 no-underline">Quote</Link></div></div>)}</div>}{totalPages > 1 && <div className="flex justify-end gap-2 mt-4"><button aria-label="Previous products" onClick={() => setPage(p => Math.max(1, p - 1))} className="w-7 h-7 border border-[#ddd] bg-white"><ChevronLeft size={14} className="mx-auto" /></button><button aria-label="Next products" onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="w-7 h-7 border border-[#ddd] bg-white"><ChevronRight size={14} className="mx-auto" /></button></div>}</div></section>

        <section className="bg-[#f3f3f2]"><div className="max-w-[1200px] mx-auto px-5 lg:px-8 py-10 md:py-14"><p className="text-[#c92f45] text-[9px] font-bold tracking-[.25em] uppercase mb-2">Why Atlantis</p><h2 className="font-serif text-[26px] sm:text-[30px] font-normal mb-8">Wholesale infrastructure for FMCG trade</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-7">{WHY.map(([number, title, sub]) => <div key={number}><div className="text-[#c92f45] font-serif text-[22px] mb-3">{number}</div><h3 className="text-[11px] font-semibold">{title}</h3><p className="text-[10px] leading-5 text-[#818286] mt-2">{sub}</p></div>)}</div></div></section>

        <section className="bg-[#17181c] text-white relative overflow-hidden"><div className="absolute right-0 top-0 w-36 h-full border-l border-[#c92f45]/70 rotate-[35deg] translate-x-16" /><div className="max-w-[1200px] mx-auto px-5 lg:px-8 py-10 md:py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"><div><h2 className="font-serif text-[28px] sm:text-[32px] font-normal">Order by the pallet. Save by the truck.</h2><p className="text-[11px] text-white/60 mt-2">Volume-tier pricing, dedicated support and consolidated shipping.</p></div><div className="flex gap-3"><Link href="/auth/register?role=customer" className="bg-[#c92f45] px-5 h-10 inline-flex items-center text-[10px] font-semibold no-underline text-white">Become a buyer</Link><Link href="/contact" className="border border-white/60 px-5 h-10 inline-flex items-center text-[10px] font-semibold no-underline text-white">Contact sales</Link></div></div></section>
      </main>
    </div>
  );
}
