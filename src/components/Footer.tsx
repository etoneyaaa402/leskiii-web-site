import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations('Footer');
  return (
    <div>
      <footer className="flex flex-col md:flex-row gap-6 justify-center m-6">
        <ul className="flex flex-row gap-6 justify-center">
          <li><a href="mailto:lisionok402@yandex.ru">{t('email')}</a></li>
          <li><a href="https://t.me/lesskiii"> {t('telegram')}</a></li>
          <li><a href="tel:+375333777332"> {t('phone')}</a></li>
        </ul>
        <p className="text-center"><a href="/files/cv.pdf" download className="transition-colors hover:text-blue-500">{t('download')}</a></p>
      </footer>
    </div>
  );
}