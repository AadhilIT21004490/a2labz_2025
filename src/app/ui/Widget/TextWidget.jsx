'use client';
import { useLanguage } from '@/app/i18n';
import React from 'react'
import Div from '../Div'

export default function TextWidget({logoSrc, logoAlt, text}) {
  const { t } = useLanguage();
  return (
    <Div className="cs-text_widget">
      <img src={logoSrc} alt={logoAlt} width={200} height={49} />
      <p>{t(text)}</p>
    </Div>
  )
}
