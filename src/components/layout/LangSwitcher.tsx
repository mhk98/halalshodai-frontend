'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/components/providers/Providers';
import { lp, stripLang } from '@/lib/routes';
import type { Lang } from '@/types';

const OPTIONS: { lang: Lang; label: string; name: string }[] = [
  { lang: 'en', label: 'EN', name: 'English' },
  { lang: 'bn', label: 'বাং', name: 'বাংলা' },
];

/**
 * Links to the same page in the other language. The query string is appended on
 * click (reading it during render would need a Suspense boundary on static pages).
 *  - default: a plain text link ("English" / "বাংলা"), used in the mobile menu
 *  - variant="toggle": compact EN | বাং segmented switch for the dark header bar
 */
export default function LangSwitcher({ className = '', variant = 'link' }: { className?: string; variant?: 'link' | 'toggle' }) {
  const { lang } = useApp();
  const pathname = usePathname();
  const base = stripLang(pathname || '/');

  const go = (target: string) => (e: React.MouseEvent) => {
    if (window.location.search) {
      e.preventDefault();
      window.location.href = target + window.location.search;
    }
  };

  if (variant === 'toggle') {
    return (
      <div role="group" aria-label="Language" className={`flex shrink-0 items-center rounded-full bg-black/25 p-0.5 text-xs font-semibold ${className}`}>
        {OPTIONS.map((o) => {
          const active = o.lang === lang;
          const target = lp(o.lang, base);
          return active ? (
            <span key={o.lang} aria-current="true" className="rounded-full bg-gold-500 px-2.5 py-1 text-gray-900">{o.label}</span>
          ) : (
            <Link key={o.lang} href={target} hrefLang={o.lang} prefetch={false} onClick={go(target)} title={o.name} className="rounded-full px-2.5 py-1 text-white/80 hover:text-white">
              {o.label}
            </Link>
          );
        })}
      </div>
    );
  }

  const other = lang === 'bn' ? 'en' : 'bn';
  const target = lp(other, base);
  return (
    <Link href={target} hrefLang={other} prefetch={false} className={`font-medium hover:text-white ${className}`} onClick={go(target)}>
      {other === 'en' ? 'English' : 'বাংলা'}
    </Link>
  );
}
