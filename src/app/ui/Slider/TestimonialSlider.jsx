'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { useLanguage } from '@/app/i18n';
import testimonials from '@/data/testimonials.json';
import Div from '../Div';
import GlowBackdrop from '../GlowBackdrop';
import SectionHeading from '../SectionHeading';
import Spacing from '../Spacing';

// Clients without a photo get their initials
const Photo = ({ item, size }) =>
  item.photo ? (
    <Image src={item.photo} alt="" width={size} height={size} />
  ) : (
    <span className="cs-testimonials_initials" aria-hidden="true">
      {item.name
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word[0])
        .join('')}
    </span>
  );

function Rating({ value }) {
  return (
    <Div className="cs-rating" role="img" aria-label={`${Number(value)} / 5`}>
      <Div className="cs-rating_bg" style={{ backgroundImage: 'url(/images/rating.svg)' }} />
      <Div
        className="cs-rating_percentage"
        style={{ backgroundImage: 'url(/images/rating.svg)', width: `${value * 20}%` }}
      />
    </Div>
  );
}

export default function TestimonialSlider() {
  const { lang, t } = useLanguage();
  const listRef = useRef(null);
  const [active, setActive] = useState(0);
  const count = testimonials.length;
  const inLang = (item, field) => (lang === 'ar' && item[`${field}Ar`]) || item[field];
  const goTo = index => setActive((index + count) % count);

  // Keep the current client in view inside the list, without moving the page
  useEffect(() => {
    const list = listRef.current;
    const person = list?.children[active];
    if (!person) return;
    const a = list.getBoundingClientRect();
    const b = person.getBoundingClientRect();
    list.scrollBy(
      b.left + b.width / 2 - (a.left + a.width / 2),
      b.top + b.height / 2 - (a.top + a.height / 2)
    );
  }, [active]);

  if (!count) return null;

  return (
    <Div className="cs-testimonials">
      <GlowBackdrop />
      <Div className="container">
        <SectionHeading
          title="What our clients say"
          subtitle="Testimonials"
          variant="cs-style1 text-center"
        />
        <Spacing lg="60" md="35" />
        <Div className="cs-testimonials_in">
          <Div className="cs-testimonials_side">
            <div
              ref={listRef}
              className={`cs-testimonials_people ${count > 5 ? 'is-long' : ''}`}
            >
              {testimonials.map((item, index) => (
                <button
                  type="button"
                  key={index}
                  className={`cs-testimonials_person ${index === active ? 'active' : ''}`}
                  aria-current={index === active}
                  onClick={() => goTo(index)}
                >
                  <Photo item={item} size={56} />
                  <span className="cs-testimonials_who">
                    <strong>{item.name}</strong>
                    <span>{inLang(item, 'role')}</span>
                  </span>
                  {/* Fills up, then moves on; CSS pauses it on hover */}
                  {index === active && count > 1 && (
                    <span
                      className="cs-testimonials_progress"
                      onAnimationEnd={() => goTo(active + 1)}
                    />
                  )}
                </button>
              ))}
            </div>
          </Div>

          <Div className="cs-testimonials_card">
            <Icon icon="fa:quote-left" className="cs-testimonials_mark" />
            <Div className="cs-testimonials_quotes">
              {testimonials.map((item, index) => (
                <figure
                  key={index}
                  className={`cs-testimonials_quote ${index === active ? 'active' : ''}`}
                  aria-hidden={index !== active}
                >
                  {item.rating && <Rating value={item.rating} />}
                  <blockquote>{inLang(item, 'text')}</blockquote>
                  <figcaption>
                    <Photo item={item} size={72} />
                    <span className="cs-testimonials_who">
                      <strong>{item.name}</strong>
                      <span>{inLang(item, 'role')}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </Div>
            {count > 1 && (
              <Div className="cs-testimonials_arrows">
                <button type="button" aria-label={t('Previous')} onClick={() => goTo(active - 1)}>
                  <Icon icon="bi:arrow-left" />
                </button>
                <button type="button" aria-label={t('Next')} onClick={() => goTo(active + 1)}>
                  <Icon icon="bi:arrow-right" />
                </button>
              </Div>
            )}
          </Div>
        </Div>
      </Div>
    </Div>
  );
}
