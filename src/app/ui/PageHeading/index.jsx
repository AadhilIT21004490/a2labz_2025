'use client';
import { useLanguage } from '@/app/i18n';
import React from 'react';
import Link from '@/app/ui/LocalLink';
import Div from '../Div';

export default function PageHeading({ title, bgSrc, pageLinkText }) {
  const { t } = useLanguage();
  return (
    <Div
      className="cs-page_heading cs-style1 cs-center text-center cs-bg"
      style={{ backgroundImage: `url(${bgSrc})` }}
    >
      <Div className="container">
        <Div className="cs-page_heading_in">
          <h1 className="cs-page_title cs-font_50 cs-white_color">{t(title)}</h1>
          <ol className="breadcrumb text-uppercase">
            <li className="breadcrumb-item">
              <Link href="/">{t('Home')}</Link>
            </li>
            <li className="breadcrumb-item active">{t(pageLinkText)}</li>
          </ol>
        </Div>
      </Div>
    </Div>
  );
}
