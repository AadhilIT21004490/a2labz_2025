'use client';
import { useLanguage } from '@/app/i18n';
import React from 'react';
import { Icon } from '@iconify/react';
import Link from '@/app/ui/LocalLink';

export default function Button({ btnLink, btnText, variant, icon }) {
  const { t } = useLanguage();
  return (
    <Link
      href={btnLink}
      className={variant ? `cs-text_btn ${variant}` : 'cs-text_btn'}
    >
      <>
        <span>{t(btnText)}</span>
        {icon ? icon : <Icon icon="bi:arrow-right" />}
      </>
    </Link>
  );
}
