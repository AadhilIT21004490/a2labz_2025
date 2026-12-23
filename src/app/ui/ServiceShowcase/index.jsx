'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { useLanguage } from '@/app/i18n';
import Div from '../Div';
import GlowBackdrop from '../GlowBackdrop';
import SectionHeading from '../SectionHeading';

const services = [
  {
    title: 'E-Commerce Web Apps',
    text: 'Online stores with secure payments, order management and a powerful admin dashboard.',
    href: '/service/e-commerce',
    src: '/images/ecom.jpg',
    icon: 'bi:cart3',
  },
  {
    title: 'AI Agents Development',
    text: 'Smart agents that automate repetitive tasks and support your customers.',
    href: '/service/ai-agents',
    src: '/images/Ai.jpg',
    icon: 'bi:robot',
  },
  {
    title: 'Company Websites',
    text: 'Fast, responsive websites that build trust and bring in new clients.',
    href: '/service/company-website',
    src: '/images/company.jpg',
    icon: 'bi:window-stack',
  },
  {
    title: 'Data Science & AI Solutions',
    text: 'Turn your data into predictions, insights and smarter decisions.',
    href: '/service/data-science-ai',
    src: '/images/ml.jpg',
    icon: 'bi:graph-up-arrow',
  },
];

export default function ServiceShowcase() {
  const { t } = useLanguage();

  return (
    <Div className="cs-services" id="service">
      <GlowBackdrop />
      <Div className="container">
        <Div className="cs-services_in">
          <Div className="cs-services_heading">
            <SectionHeading
              title="Services we can help you with"
              subtitle="What Can We Do"
              btnText="See All Services"
              btnLink="/service"
            />
          </Div>
          <Div className="cs-services_grid">
            {services.map(service => (
              <Link href={service.href} className="cs-service_card" key={service.href}>
                <span className="cs-service_media">
                  <Image
                    src={service.src}
                    alt=""
                    fill
                    sizes="(max-width: 575px) 92vw, (max-width: 1199px) 46vw, 420px"
                  />
                </span>
                <span className="cs-service_icon">
                  <Icon icon={service.icon} />
                </span>
                <span className="cs-service_panel">
                  <span className="cs-service_title">
                    {t(service.title)}
                    <Icon icon="bi:arrow-up-right" />
                  </span>
                  <span className="cs-service_text">{t(service.text)}</span>
                </span>
              </Link>
            ))}
          </Div>
        </Div>
      </Div>
    </Div>
  );
}
