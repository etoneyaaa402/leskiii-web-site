
"use client";
import Button from "../blocks/Button";
import CopyableText from "../blocks/CopyableText";
import { useTranslations } from "next-intl";

export default function HeroPage() {
  const t = useTranslations('Hero');
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 m-6 mb-10 place-items-center">
        <p className="text-5xl leading-none tracking-tight md:text-7xl lg:text-9xl">{t('name')}</p>
        <img src="/images/me-2.webp" alt="avatar-photo" className="w-100 h-auto"/>
        <div className="text-1xl md:text-2xl lg:text-4xl">
          <p>{t('position')}</p>
          <p>{t('birthday')}</p>
          <p>{t('country')}</p>
          <p>
            <CopyableText href="mailto:lisionok402@yandex.ru" value="lisionok402@yandex.ru">
              **lisionok402@yandex.ru
            </CopyableText>
          </p>
          <p>
            <CopyableText href="tel:+375333777332" value="+375333777332">
              **+375(33)377-73-32
            </CopyableText>
          </p>
          <p><a href="https://t.me/lesskiii" className="hover:text-blue-500">{t('tg')}</a></p>
          <div className="flex flex-row justify-between p-0 mt-2">
            <p><a href="https://github.com/etoneyaaa402" className="hover:text-blue-500 hover:underline">GitHub</a></p>
            <p><a href="#" className="hover:text-blue-500 hover:underline">LinkedIn</a></p>
          </div>
        </div>
      </div>
      <div className="flex flex-row gap-3 md:gap-6 m-6 justify-center md:justify-start">
        <Button text={t("check my cases")} href="/cases" variant="primary" />
        <Button text={t("experience")} href="/experience" variant="secondary"/>
      </div>
    </div>
  );
}