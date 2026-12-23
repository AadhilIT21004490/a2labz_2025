'use client';
import { useLanguage } from '@/app/i18n';
import React from 'react'
import Link from '@/app/ui/LocalLink';

export default function MenuWidget({menuItems, menuHeading, variant}) {
  const { t } = useLanguage();
  return (
    <>
      {menuHeading && <h2 className="cs-widget_title">{t(menuHeading)}</h2>}
      <ul className={`${variant ? `cs-menu_widget ${variant}` : 'cs-menu_widget cs-style1'} cs-mp0`}>
        {menuItems.map((item, index) => (
          <li key={index}>
            {item.href ? <Link href={item.href}>{t(item.title)}</Link> : t(item.title)}
          </li>
        ))}
      </ul>
    </>
  )
}
