'use client';
import { useLanguage } from '@/app/i18n';
import React from 'react';
import Div from '../Div';

export default function MovingText({ text, variant }) {
  const { t } = useLanguage();
  return (
    <Div
      className={`cs-moving_text_wrap cs-bold cs-primary_font ${
        variant ? variant : ''
      }`}
    >
      <Div className="cs-moving_text_in">
        <Div className="cs-moving_text">{t(text)}</Div>
        <Div className="cs-moving_text">{t(text)}</Div>
      </Div>
    </Div>
  );
}
