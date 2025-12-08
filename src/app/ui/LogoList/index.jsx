"use client";
import React from "react";
import Div from "../Div";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay } from "swiper";

import "swiper/css";

SwiperCore.use([Autoplay]);

const partnerLogos = [
  { src: '/images/clients/vantek.png', alt: 'Partner' },
  { src: '/images/clients/ips.png', alt: 'Partner' },
  { src: '/images/clients/acl.png', alt: 'Partner' },
  { src: '/images/clients/aiva.png', alt: 'Partner' },
  { src: '/images/clients/crest.png', alt: 'Partner' },
  { src: '/images/clients/al-thario.png', alt: 'Partner' },
  { src: '/images/clients/lords.png', alt: 'Partner' },
  { src: '/images/clients/awa.png', alt: 'Partner' },
  { src: '/images/clients/wh.png', alt: 'Partner' },
  { src: '/images/clients/iblack.png', alt: 'Partner' },
];

export default function LogoListClient() {
  return (
    <Div className="cs-partner_logo_wrap py-5">
      <Swiper
        slidesPerView={4}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 20 },
          640: { slidesPerView: 4, spaceBetween: 25 },
          1024: { slidesPerView: 5, spaceBetween: 30 },
        }}
      >
        {partnerLogos.map((logo, i) => (
          <SwiperSlide key={i}>
            <div className="d-flex justify-content-center align-items-center">
              <img src={logo.src} alt={logo.alt} className="partner-logo-img" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </Div>
  );
}
