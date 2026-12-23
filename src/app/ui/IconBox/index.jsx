'use client';
import { useLanguage } from '@/app/i18n';
import React from 'react';
import parse from 'html-react-parser';
import Div from '../Div';

export default function IconBox({ title, subtitle, icon }) {
  const { t } = useLanguage();
  return (
    <Div className="cs-iconbox cs-style1 text-center">
      <Div className="cs-iconbox_icon">
        <img src={icon} alt="Icon" width={70}/>
      </Div>
      <h2 className="cs-iconbox_title">{parse(t(title))}</h2>
      <Div className="cs-iconbox_subtitle">{parse(t(subtitle))}</Div>
    </Div>
  );
}
