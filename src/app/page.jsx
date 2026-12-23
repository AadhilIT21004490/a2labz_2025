import Cta from '@/app/ui/Cta';
import Div from '@/app/ui/Div';
import FunFact from '@/app/ui/FunFact';
import Hero from '@/app/ui/Hero';
import LogoList from '@/app/ui/LogoList';
import MovingText from '@/app/ui/MovingText';
import SectionHeading from '@/app/ui/SectionHeading';
import PortfolioShowcase from '@/app/ui/PortfolioShowcase';
import ServiceShowcase from '@/app/ui/ServiceShowcase';
import TestimonialSlider from '@/app/ui/Slider/TestimonialSlider';
import Spacing from '@/app/ui/Spacing';
import portfolioData from "@/data/portfolioData.json";
import socialLinks from "@/data/socialLinks.json";
import { pageMetadata } from "@/app/seo";

export const generateMetadata = () => pageMetadata('/');

// FunFact Data
const funfaceData = [
  {
    title: 'Global Happy Clients',
    factNumber: '113',
  },
  {
    title: 'Project Completed',
    factNumber: '126',
  },
  {
    title: 'Team Members',
    factNumber: '25',
  },
  {
    title: 'Digital products',
    factNumber: '58',
  },
];


const allowedIds = [16, 17, 1, 2, 3, 14, 15];

const filteredPortfolio = portfolioData
  .filter(item => allowedIds.includes(item.id)) // keep only specific IDs
  .map(item => ({
    title: item.title,
    description: item.descrption,
    href: item.href,
    src: item.lands,
    slug: item.slug,
    category: item.category,
  }));

export default function Home() {
  return (
    <>
      {/* Start Hero Section */}
      <Hero
        title="We build your<br/> IT Solutions"
        subtitle="We create exceptional digital products and AI solutions, partnering with startups and enterprises globally to build innovative technologies that drive results."
        btnText="Get a Quote"
        btnLink="/contact"
        scrollDownId="#service"
        socialLinksHeading="Follow Us"
        heroSocialLinks={socialLinks}
        bgImageUrl="/images/hero_bg.webp"
      />
      {/* End Hero Section */}

      {/* Start FunFact Section */}
      <div className="container">
        <FunFact
          variant="cs-type1"
          title="Our Story"
          subtitle="With happy clients around the world and a passionate, skilled team, our continued success is no coincidence — it’s the result of talent, trust, and teamwork."
          data={funfaceData}
        />
      </div>
      {/* End FunFact Section */}

      {/* Start Service Section */}
      <Spacing lg="90" md="50" />
      <ServiceShowcase />
      {/* End Service Section */}

      {/* Start Portfolio Section */}
      <Spacing lg="90" md="50" />
      <Div>
        <Div className="container">
          <SectionHeading
            title="Portfolio to explore"
            subtitle="Latest Projects"
            variant="cs-style1 text-center"
          />
          <Spacing lg="40" md="20" />
        </Div>
        <PortfolioShowcase data={filteredPortfolio} />
      </Div>
      {/* End Portfolio Section */}

      {/* Start Awards Section */}
      {/* <Spacing lg="150" md="80" />
      <Div className="cs-shape_wrap_2">
        <Div className="cs-shape_2">
          <Div />
        </Div>
        <Div className="container">
          <Div className="row">
            <Div className="col-xl-4">
              <SectionHeading
                title="We get multiple awards"
                subtitle="Our Awards"
                variant="cs-style1"
              />
              <Spacing lg="90" md="45" />
            </Div>
            <Div className="col-xl-7 offset-xl-1">
              <TimelineSlider />
            </Div>
          </Div>
        </Div>
      </Div> */}
      {/* End Awards Section */}

      {/* Start Video Block Section */}
      {/* <Spacing lg="130" md="70" />
      <Div className="container">
        <h2 className="cs-font_50 cs-m0 text-center cs-line_height_4">
          Our agile process is ability to adapt and respond to change. Agile
          organizations view change as an opportunity, not a threat.
        </h2>
        <Spacing lg="70" md="70" />
        <VideoModal
          videoSrc="https://www.youtube.com/watch?v=aAvDI1qae-U"
          bgUrl="/images/video_bg.jpeg"
        />
      </Div> */}
      {/* End Video Block Section */}

      <Spacing lg="150" md="80" />

      {/* Start Testimonial Section */}
      <TestimonialSlider />
      {/* End Testimonial Section */}

      {/* Start Blog Section */}
      {/* <Spacing lg="150" md="80" />
      <Div className="cs-shape_wrap_4">
        <Div className="cs-shape_4"></Div>
        <Div className="cs-shape_4"></Div>
        <Div className="container">
          <Div className="row">
            <Div className="col-xl-4">
              <SectionHeading
                title="Explore recent publication"
                subtitle="Our Blog"
                btnText="View More Blog"
                btnLink="/blog"
              />
              <Spacing lg="90" md="45" />
            </Div>
            <Div className="col-xl-7 offset-xl-1">
              <Div className="cs-half_of_full_width">
                <PostSlider />
              </Div>
            </Div>
          </Div>
        </Div>
      </Div> */}
      {/* End Blog Section */}

      {/* Start MovingText Section */}
      <Spacing lg="125" md="70" />
      <MovingText text="Our reputed world wide partners" />
      <Spacing lg="105" md="70" />
      {/* End MovingText Section */}

      {/* Start LogoList Section */}
      <Div className="container">
        <LogoList />
      </Div>
      <Spacing lg="150" md="80" />
      {/* End LogoList Section */}

      {/* Start CTA Section */}
      <Div className="container">
        <Cta
          title="Let’s discuss and make <br />something <i>cool</i> together"
          btnText="Apply For Meeting"
          btnLink="/contact"
          bgSrc="/images/cta_bg.jpeg"
        />
      </Div>
      {/* End CTA Section */}
    </>
  );
}
