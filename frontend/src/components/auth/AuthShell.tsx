'use client';

import * as React from 'react';
import Link from 'next/link';
import { Boxes, ShieldCheck, Layers, Sparkles, ListChecks, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { checkPassword } from '@/lib/password-policy';

/** Atlantis Distribution wordmark exactly as the storefront header renders it. */
export function AtlantisMark({ className }: { className?: string }) {
    return (
        <Link href="/" aria-label="Atlantis Distribution home" className={cn('inline-flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#C92F45]/60', className)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/atlantis-mark.png" alt="" width={32} height={32} className="w-8 h-8 object-contain rounded-lg" />
            <span className="text-[18px] font-black tracking-tighter uppercase"><span className="text-heading">ALI</span><span className="ms-[0.3em] text-[#C92F45]">FMCG.</span></span>
        </Link>
    );
}

/** Only capabilities that exist in the marketplace today. */
const POINTS = [
    { icon: Layers, title: 'Priced by case, pallet and truckload', text: 'Each listing shows the tier price and the pack sizes behind it.' },
    { icon: Boxes, title: 'Mixed pallets and truckloads', text: 'Combine lines into one load when they ship from the same site.' },
    { icon: Sparkles, title: 'New supplier offers', text: 'Filter offers listed today, this week or this month.' },
    { icon: ListChecks, title: 'Lists and reorders', text: 'Keep regular lines in lists and reorder at current prices.' },
    { icon: ShieldCheck, title: 'Reviewed trading accounts', text: 'Our team reviews every account before it can trade.' },
];

/**
 * Split layout for every auth screen: a quiet brand panel (lg+) and a
 * readable form column. Mobile shows just the form with the wordmark.
 */
export function AuthShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
    return (
        <div className="min-h-[100dvh] bg-surface-2 text-start lg:grid lg:grid-cols-[minmax(360px,0.85fr)_minmax(0,1.15fr)] xl:grid-cols-[minmax(420px,0.75fr)_minmax(0,1.25fr)]">
            <aside className="hidden lg:flex flex-col justify-between bg-[#17181C] text-white px-10 xl:px-14 py-10 sticky top-0 h-[100dvh]">
                <Link href="/" aria-label="Atlantis Distribution home" className="inline-flex items-center gap-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/atlantis-mark.png" alt="" width={32} height={32} className="w-8 h-8 object-contain rounded-lg bg-white/95 p-0.5" />
                    <span className="text-[18px] font-black tracking-tighter uppercase">ALI<span className="ms-[0.3em] text-[#C92F45]">FMCG.</span></span>
                </Link>
                <div className="max-w-[420px]">
                    <p className="text-[13px] font-medium text-[#C92F45]">Wholesale FMCG · Europe &amp; Gulf</p>
                    <h2 className="mt-2 text-[26px] xl:text-[30px] leading-tight font-semibold">Wholesale sourcing for volume traders.</h2>
                    <ul className="mt-7 space-y-4">
                        {POINTS.map(({ icon: Icon, title, text }) => (
                            <li key={title} className="flex gap-3">
                                <span className="w-9 h-9 shrink-0 rounded-xl bg-white/10 text-[#C92F45] flex items-center justify-center"><Icon size={17} /></span>
                                <span><span className="block text-[14.5px] font-semibold">{title}</span><span className="block text-[13px] text-white/65">{text}</span></span>
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="text-[12px] text-white/45">© {new Date().getFullYear()} Atlantis Distribution · <a href="mailto:Info@atlantisfmcg.com" className="hover:text-white">Info@atlantisfmcg.com</a></p>
            </aside>
            <main className="min-h-[100dvh] flex flex-col px-4 sm:px-8 py-6 sm:py-10">
                <div className="lg:hidden mb-6"><AtlantisMark /></div>
                <div className={cn('w-full mx-auto my-auto', wide ? 'max-w-[600px]' : 'max-w-[440px]')}>{children}</div>
            </main>
        </div>
    );
}

/** Shared form primitives so every auth screen looks identical. */
export const authInput = 'w-full h-11 px-3.5 rounded-xl ring-1 ring-line bg-surface text-[14.5px] text-ink outline-none transition-shadow focus:ring-2 focus:ring-[#C92F45] placeholder:text-ink-4 aria-[invalid=true]:ring-[#DC2626] disabled:bg-surface-2 disabled:text-ink-3';
export const authLabel = 'block text-[13px] font-medium text-ink-2 mb-1.5';
export const authPrimary = 'w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-cta hover:bg-cta-hover text-cta-fg text-[14.5px] font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed';
export const authSecondary = 'h-11 px-4 inline-flex items-center justify-center gap-2 rounded-xl ring-1 ring-line-strong text-[14.5px] font-semibold text-ink hover:bg-surface-2 transition-colors disabled:opacity-60';

/**
 * Native select with a consistent chevron, padding and height (the platform
 * arrow differs per browser and clipped long options).
 */
export function AuthSelect({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
    return (
        <span className={cn('relative block', className)}>
            <select {...props} className={cn(authInput, 'appearance-none pe-9 truncate cursor-pointer')}>{children}</select>
            <ChevronDown aria-hidden size={16} className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-ink-3" />
        </span>
    );
}

export function FieldError({ id, children }: { id: string; children?: React.ReactNode }) {
    if (!children) return null;
    return <p id={id} className="mt-1.5 text-[12.5px] text-[#B91C1C]">{children}</p>;
}

export function FormAlert({ tone = 'error', children }: { tone?: 'error' | 'info' | 'ok'; children: React.ReactNode }) {
    return (
        <div role={tone === 'error' ? 'alert' : 'status'} className={cn('rounded-xl px-3.5 py-3 text-[13.5px] ring-1',
            tone === 'error' ? 'bg-[#FEF2F2] ring-[#FECACA] text-[#991B1B] dark:bg-red-500/10 dark:ring-red-500/30 dark:text-red-300'
                : tone === 'ok' ? 'bg-teal-soft ring-[#C92F45]/40 text-ink'
                    : 'bg-surface-2 ring-line text-ink-2')}>
            {children}
        </div>
    );
}

/** Password rules shared by sign-up, reset and change (mirrors the server policy). */
export const PASSWORD_RULES = [
    { id: 'len', label: 'At least 12 characters', test: (p: string) => p.length >= 12 },
    { id: 'mix', label: '3 of: lower, upper, number, symbol', test: (p: string) => [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(p)).length >= 3 },
    { id: 'common', label: 'Not common or predictable', test: (p: string) => p.length > 0 && !checkPassword(p).problems.some((x) => /common|predictable/i.test(x)) },
];
export const passwordOk = (p: string, ctx?: { email?: string; name?: string }) => checkPassword(p, ctx).ok;

const STRENGTH = [
    { label: 'Weak', bar: 'bg-[#DC2626]', text: 'text-[#B91C1C]' },
    { label: 'Weak', bar: 'bg-[#DC2626]', text: 'text-[#B91C1C]' },
    { label: 'Fair', bar: 'bg-[#D97706]', text: 'text-[#B45309]' },
    { label: 'Strong', bar: 'bg-[#C92F45]', text: 'text-teal' },
];

/** Strength meter + checklist + the specific reasons the server would reject it. */
export function PasswordChecklist({ value, email, name }: { value: string; email?: string; name?: string }) {
    const res = checkPassword(value, { email, name });
    const score = value ? res.score : 0;
    const s = STRENGTH[score];
    const extra = res.problems.filter((p) => /email|name|space/i.test(p));
    return (
        <div className="mt-2">
            <div className="flex items-center gap-2" aria-live="polite">
                <span className="flex-1 grid grid-cols-3 gap-1" aria-hidden>
                    {[1, 2, 3].map((n) => <span key={n} className={cn('h-1.5 rounded-full transition-colors', value && score >= n ? s.bar : 'bg-surface-3')} />)}
                </span>
                <span className={cn('w-14 text-end text-[12px] font-semibold', value ? s.text : 'text-ink-4')}>{value ? (res.ok ? (score === 3 ? 'Strong' : 'Fair') : 'Weak') : ''}<span className="sr-only">{value ? ' password strength' : ''}</span></span>
            </div>
            <ul className="mt-2 grid sm:grid-cols-3 gap-x-3 gap-y-1" aria-label="Password requirements">
                {PASSWORD_RULES.map((r) => {
                    const ok = r.test(value);
                    return (
                        <li key={r.id} className={cn('flex items-center gap-1.5 text-[12px]', ok ? 'text-teal' : 'text-ink-3')}>
                            <span aria-hidden className={cn('w-3.5 h-3.5 shrink-0 rounded-full flex items-center justify-center text-[9px] font-bold', ok ? 'bg-[#C92F45] text-white' : 'ring-1 ring-line-strong')}>{ok ? '✓' : ''}</span>
                            {r.label}<span className="sr-only">{ok ? ' — met' : ' — not met'}</span>
                        </li>
                    );
                })}
            </ul>
            {value && extra.map((p) => <p key={p} className="mt-1 text-[12px] text-[#B45309]">{p}</p>)}
        </div>
    );
}
