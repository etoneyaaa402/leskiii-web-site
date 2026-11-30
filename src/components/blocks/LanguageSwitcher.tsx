
'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (nextLocale: 'en' | 'ru') => {
    router.replace(pathname, {
      locale: nextLocale
    });
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      <button
        onClick={() => switchLocale('en')}
        className={
          locale === 'en'
            ? 'font-semibold'
            : 'opacity-40 hover:opacity-100'
        }
      >
        EN
      </button>

      <span className="opacity-30">/</span>

      <button
        onClick={() => switchLocale('ru')}
        className={
          locale === 'ru'
            ? 'font-semibold'
            : 'opacity-40 hover:opacity-100'
        }
      >
        RU
      </button>
    </div>
  );
}
