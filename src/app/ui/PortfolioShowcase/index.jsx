'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from '@/app/ui/LocalLink';
import { Icon } from '@iconify/react';
import { useLanguage } from '@/app/i18n';
import Button from '../Button';
import Div from '../Div';
import GlowBackdrop from '../GlowBackdrop';

const AUTOPLAY_MS = 6000;
const SWIPE_PX = 50;

export default function PortfolioShowcase({ data }) {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStart = useRef(null);
  const wasDragged = useRef(false);
  const count = data.length;

  const goTo = index => setActive((index + count) % count);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setActive((active + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [active, paused, count]);

  // Shortest way round, so the last project sits just before the first
  const offsetOf = index => {
    const offset = (index - active + count) % count;
    return offset > count / 2 ? offset - count : offset;
  };

  const handlePointerUp = e => {
    if (dragStart.current === null) return;
    const distance = e.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) < SWIPE_PX) return;
    wasDragged.current = true;
    const forward = lang === 'ar' ? distance > 0 : distance < 0;
    goTo(active + (forward ? 1 : -1));
  };

  const handleCardClick = (e, index) => {
    if (wasDragged.current || index !== active) e.preventDefault();
    if (!wasDragged.current) goTo(index);
  };

  return (
    <section
      className="cs-showcase"
      aria-roledescription="carousel"
      aria-label={t('Latest Projects')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <GlowBackdrop />

      <Div
        className="cs-showcase_stage"
        onPointerDown={e => {
          dragStart.current = e.clientX;
          wasDragged.current = false;
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
      >
        {data.map((item, index) => {
          const offset = offsetOf(index);
          const isActive = offset === 0;
          return (
            <Link
              key={item.slug}
              href={item.href}
              className={`cs-showcase_card ${isActive ? 'active' : ''}`}
              style={{ '--offset': offset, '--distance': Math.abs(offset) }}
              data-hidden={Math.abs(offset) > 1}
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
              draggable={false}
              onClick={e => handleCardClick(e, index)}
            >
              <span className="cs-showcase_media">
                <Image
                  src={item.src}
                  alt={t(item.title)}
                  fill
                  sizes="(max-width: 991px) 90vw, 940px"
                  draggable={false}
                />
              </span>
              <span className="cs-showcase_panel">
                <span className="cs-showcase_info">
                  <span className="cs-showcase_tag">{t(item.category)}</span>
                  <span className="cs-showcase_title">{t(item.title)}</span>
                  <span className="cs-showcase_text">{t(item.description)}</span>
                </span>
                <span className="cs-showcase_open">
                  <Icon icon="bi:arrow-up-right" />
                </span>
              </span>
            </Link>
          );
        })}
      </Div>

      <Div className="cs-showcase_controls">
        <button type="button" aria-label={t('Prev Project')} onClick={() => goTo(active - 1)}>
          <Icon icon="bi:arrow-left" />
        </button>
        <Div className="cs-showcase_dots">
          {data.map((item, index) => (
            <button
              type="button"
              key={item.slug}
              className={index === active ? 'active' : ''}
              aria-label={t(item.title)}
              aria-current={index === active}
              onClick={() => goTo(index)}
            />
          ))}
        </Div>
        <button type="button" aria-label={t('Next Project')} onClick={() => goTo(active + 1)}>
          <Icon icon="bi:arrow-right" />
        </button>
      </Div>

      <Div className="text-center">
        <Button btnLink="/portfolio" btnText="View All Projects" />
      </Div>
    </section>
  );
}
