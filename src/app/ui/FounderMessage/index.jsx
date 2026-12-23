"use client";
import { useLanguage } from '@/app/i18n';
import Image from "next/image";
import React from "react";


export default function FoundersMessage() {
  const { t } = useLanguage();
  const testimonials = [
    {
      companyLogo: "/images/a2lg clr.png",
      companyName: "A2 Labz",
      message:
        "A2 Labz was built on a passion for innovation. We strive to transform ideas into powerful digital experiences that help businesses grow, compete, and lead confidently.",
      name: "Aadhil Shihabdeen",
      position: "Founder",
      image: "/images/f1.png",
      url:"https://www.linkedin.com/in/aadhil-shihabdeen-a09730204/"
    },
    {
      companyLogo: "/images/a2lg clr.png",
      companyName: "A2 Labz",
      message:
        "we empower businesses with innovative digital solutions that accelerate growth. Our mission is simple deliver excellence, inspire progress, and create lasting impact through technology.",
      name: "Aadhil Junain",
      position: "Founder",
      image: "/images/f2.png",
      url:"https://www.linkedin.com/in/ahamed-aathil"

    },
  ];

  return (
    <div className="container py-5">
      <div className="row g-4">
        {testimonials.map((item, i) => (
          <div className="col-md-6" key={i}>
  <div
    className="p-4 h-100 rounded-4"
    style={{
      background: "#fff",
      border: "1px solid #eee",
    }}
  >
    <div className="d-flex align-items-center justify-content-between">

      {/* LEFT — TEXT SECTION (35%) */}
      <div style={{ width: "65%" }}>
        <div className="d-flex align-items-center gap-2 mb-3">
          <Image
            src={item.companyLogo}
            alt={item.companyName}
            width={120}
            height={40}
            style={{ objectFit: "contain" }}
          />
        </div>

        <p className="text-muted mb-4" style={{ fontSize: "15px" }}>
          {t(item.message)}
        </p>

        <div>
          <a href={item.url}><h5 className="fw-bold mb-1 text-black">{item.name}</h5></a>
          <p className="text-danger mb-0">{t(item.position)}</p>
        </div>
      </div>

      {/* RIGHT — IMAGE SECTION (65%) */}
      <div
        className="rounded-4 overflow-hidden"
        style={{ width: "35%", height: "260px" }}
      >
        <Image
          src={item.image}
          alt={item.name}
          width={500}
          height={260}
          style={{
            objectFit: "cover",
            width: "100%",
            height: "100%",
            pointerEvents: "none" 
          }}
        />
      </div>
    </div>
  </div>
</div>

        ))}
      </div>
    </div>
  );
}
