'use client';
import { useLanguage } from '@/app/i18n';
import React from 'react'
import Div from '../Div'

export default function Newsletter({title, subtitle, placeholder}) {
  const { t } = useLanguage();
  return (
    <>
      {title && <h2 className="cs-widget_title">{t(title)}</h2>}
      <Div className="cs-newsletter cs-style1">
        <form action="#" className="cs-newsletter_form">
          <input type="email" className="cs-newsletter_input" placeholder={placeholder} />
          <button className="cs-newsletter_btn"><span>{t('Send')}</span></button>
        </form>
        <Div className="cs-newsletter_text">{t(subtitle)}</Div>
      </Div>
    </>
  )
}
