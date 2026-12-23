'use client';
import { useLanguage } from '@/app/i18n';
import React from 'react';
import Link from '@/app/ui/LocalLink';
import Div from '../Div';

export default function Card({ title, link, src, alt }) {
  const { t } = useLanguage();
  return (
    <Link href={link} className="cs-card cs-style1">
      <>
        <img src={src} alt={alt} />
        <Div className="cs-card_overlay" />
        <Div className="cs-card_info">
          <span className=" cs-hover_layer3 cs-accent_bg" />
          <h2 className="cs-card_title">{t(title)}</h2>
        </Div>
      </>
    </Link>
  );
}
