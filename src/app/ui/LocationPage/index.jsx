import ClientIcon from '../ClientIcon';
import { getLang } from '@/app/i18n/server';
import locations from '@/data/locations.json';
import portfolioData from '@/data/portfolioData.json';
import Accordion from '../Accordion';
import Cta from '../Cta';
import Div from '../Div';
import PageHeading from '../PageHeading';
import PortfolioShowcase from '../PortfolioShowcase';
import SectionHeading from '../SectionHeading';
import ServiceShowcase from '../ServiceShowcase';
import Spacing from '../Spacing';

/** Landing page for one country. The text is in src/data/locations.json. */
export default function LocationPage({ location }) {
  const { projects, phones, address, ...texts } = locations[location];
  const lang = getLang();
  const text = texts[lang];
  const work = projects
    .map(id => portfolioData.find(item => item.id === id))
    .map(item => ({
      title: item.title,
      description: item.descrption,
      href: item.href,
      src: item.lands,
      slug: item.slug,
      category: item.category,
    }));

  return (
    <>
      <PageHeading
        title={text.heading}
        bgSrc="/images/about_hero_bg.jpeg"
        pageLinkText={text.breadcrumb}
      />
      <Spacing lg="140" md="80" />
      <Div className="container">
        <Div className="row">
          <Div className="col-lg-5">
            <SectionHeading title={text.title} subtitle={text.subtitle} />
            <Spacing lg="40" md="30" />
          </Div>
          <Div className="col-lg-6 offset-lg-1">
            {text.paragraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Spacing lg="20" md="10" />
            <ul className="cs-menu_widget cs-style1 cs-mp0">
              <li>
                <span className="cs-accent_color">
                  <ClientIcon icon="mdi:map-marker" />
                </span>
                {address[lang]}
              </li>
              <li>
                <span className="cs-accent_color">
                  <ClientIcon icon="material-symbols:add-call-rounded" />
                </span>
                <Div>
                  {text.phoneLabel}
                  {phones.map(phone => (
                    <Div key={phone}>
                      <a href={`tel:${phone.replace(/ /g, '')}`}>
                        <bdi dir="ltr">{phone}</bdi>
                      </a>
                    </Div>
                  ))}
                </Div>
              </li>
            </ul>
          </Div>
        </Div>
      </Div>
      <Spacing lg="90" md="50" />
      <ServiceShowcase all />
      <Spacing lg="110" md="60" />
      <Div className="container">
        <SectionHeading
          title={text.workTitle}
          subtitle={text.workSubtitle}
          variant="cs-style1 text-center"
        />
        <Spacing lg="40" md="20" />
      </Div>
      <PortfolioShowcase data={work} />
      <Spacing lg="150" md="80" />
      <Div className="container">
        <Div className="row">
          <Div className="col-xl-5 col-lg-6">
            <SectionHeading title={text.faqTitle} subtitle={text.faqSubtitle} />
            <Spacing lg="90" md="45" />
          </Div>
          <Div className="col-lg-6 offset-xl-1">
            <Accordion data={text.faq} />
          </Div>
        </Div>
      </Div>
      <Spacing lg="150" md="80" />
      <Div className="container">
        <Cta
          title="Let’s discuss and make <br />something <i>cool</i> together"
          btnText="Apply For Meeting"
          btnLink="/contact"
          bgSrc="/images/cta_bg.jpeg"
        />
      </Div>
    </>
  );
}
