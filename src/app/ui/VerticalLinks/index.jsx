'use client';
import { useLanguage } from '@/app/i18n';
import Div from '../Div';

export default function VerticalLinks({ title, data, variant }) {
  const { t } = useLanguage();
  return (
    <Div
      className={`cs-hero_social_wrap cs-primary_font cs-primary_color ${
        variant ? variant : ''
      }`}
    >
      {title && <Div className="cs-hero_social_title">{t(title)}</Div>}
      {data && (
        <ul className="cs-hero_social_links">
          {data.map((item, index) => (
            <li key={index}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {t(item.name)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </Div>
  );
}
