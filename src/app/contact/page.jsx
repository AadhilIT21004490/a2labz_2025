'use client'
import { Translate } from '@/app/i18n';
import Div from "@/app/ui/Div";
import SectionHeading from "@/app/ui/SectionHeading";
import Spacing from "@/app/ui/Spacing";
import ContactInfoWidget from "@/app/ui/Widget/ContactInfoWidget";
import ContactForm from "@/app/ui/ContactForm";
import GlowBackdrop from "@/app/ui/GlowBackdrop";
import Image from "next/image";

export default function ContactPage() {
  return (
    <Translate>
      {/* <PageHeading
        title="Contact Us"
        bgSrc="/images/contact_hero_bg.jpeg"
        pageLinkText="Contact"
      /> */}
      <Spacing lg="150" md="80" />
      <Div className="cs-contact">
        <GlowBackdrop />
        <Div className="container">
          <Div className="row">
            <Div className="col-lg-6">
              <SectionHeading
                title="Do you have a project <br/>in your mind?"
                subtitle="Get in Touch"
                titleTag="h1"
              />
              <Spacing lg="55" md="30" />
              <ContactInfoWidget withIcon />
              <Spacing lg="0" md="50" />
            </Div>
            <Div className="col-lg-6">
              <ContactForm />
            </Div>
          </Div>
        </Div>
      </Div>
      <Div className="cs-google_map d-flex justify-content-center">
        <div style={{ position: "relative", width: "100%", maxWidth: "1200px", height: "auto" }}>
          <Image
            src="/images/globe.png"
            alt="globe locations"
            fill
            style={{ objectFit: "contain", pointerEvents: "none" }} // disables clicks
          />
        </div>
      </Div>

    </Translate>
  );
}
