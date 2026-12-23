"use client";
import { Translate } from '@/app/i18n';
import Cta from "@/app/ui/Cta";
import Div from "@/app/ui/Div";
import PageHeading from "@/app/ui/PageHeading";
import SectionHeading from "@/app/ui/SectionHeading";
import Spacing from "@/app/ui/Spacing";
import Image from "next/image";
import imgUrl from "../../../public/images/case_study_img_1.jpeg";

export default function TermsPage() {
  return (
    <Translate>
      <Spacing lg="145" md="80" />
      <Div className="container">
        <SectionHeading
          title="A2 Labz Important Terms & Conditions"
          subtitle="Terms & Conditions"
          variant="cs-style1 text-center"
        />
        <Spacing lg="90" md="45" />
        <Image
          src={imgUrl}
          alt="Thumb"
          className="w-100 cs-radius_15"
          placeholder="blur"
        />
        <Spacing lg="140" md="80" />
        <div className="border border-secondary p-3" style={{ borderRadius: "1%" }}>
            
        <h2 className="cs-font_38 text-center">
          Welcome to <strong>A2 Labz</strong>!
        </h2>
        <Spacing lg="60" md="45" />
        <div className="container my-5">
          <p>
            These terms and conditions outline the rules and regulations for the
            use of
            <strong> A2 Labz's</strong> Website.
          </p>

          <p>
            By accessing this website we assume you accept these terms and
            conditions. Do not continue to use <strong>A2 Labz</strong> if you
            do not agree to take all of the terms and conditions stated on this
            page.
          </p>

          <h4 className="mt-4">Terminology</h4>
          <p>
            The following terminology applies to these Terms and Conditions,
            Privacy Statement and Disclaimer Notice, and all Agreements:
            "Client", "You" and "Your" refers to you, the person who logs on
            this website and is compliant with the Company’s terms and
            conditions. "The Company", "Ourselves", "We", "Our" and "Us", refers
            to our Company. "Party", "Parties", or "Us", refers to both the
            Client and ourselves.
          </p>

          <h4 className="mt-4">Cookies</h4>
          <p>
            We employ the use of cookies. By accessing <strong>A2 Labz</strong>,
            you agreed to use cookies in agreement with A2 Labz's Privacy
            Policy.
          </p>

          <h4 className="mt-4">License</h4>
          <p>
            Unless otherwise stated, <strong>A2 Labz</strong> and/or its
            licensors own the intellectual property rights for all material on
            A2 Labz. All rights are reserved.
          </p>

          <p>You must not:</p>
          <ul>
            <li>Republish material from A2 Labz</li>
            <li>Sell, rent, or sub-license material from A2 Labz</li>
            <li>Reproduce or copy material from A2 Labz</li>
            <li>Redistribute content from A2 Labz</li>
          </ul>

          <h4 className="mt-4">Comments & User Content</h4>
          <p>
            Parts of this website allow users to post and exchange opinions. A2
            Labz does not filter, edit, or review Comments prior to their
            appearance on the website. Comments reflect the views of the person
            posting them.
          </p>

          <p>You warrant that:</p>
          <ul>
            <li>You are authorized to post comments</li>
            <li>
              Comments do not violate any copyright or intellectual property
              rights
            </li>
            <li>Comments are not defamatory, offensive, or illegal</li>
            <li>
              Comments are not used for business solicitation or unlawful
              activity
            </li>
          </ul>

          <p>
            You grant A2 Labz a non-exclusive license to use, reproduce, and
            edit your comments in any media.
          </p>

          <h4 className="mt-4">Hyperlinking to Our Content</h4>
          <p>
            The following organizations may link to our website without prior
            written approval:
          </p>
          <ul>
            <li>Government agencies</li>
            <li>Search engines</li>
            <li>News organizations</li>
            <li>Online directory distributors</li>
            <li>System-wide accredited businesses</li>
          </ul>

          <p>
            Other organizations may request approval by contacting A2 Labz via
            email. Approved organizations may link using:
          </p>
          <ul>
            <li>Our corporate name</li>
            <li>The URL being linked to</li>
            <li>A description that fits the linking site’s context</li>
          </ul>

          <h4 className="mt-4">iFrames</h4>
          <p>
            Without written permission, you may not create frames around our
            webpages that alter their visual presentation.
          </p>

          <h4 className="mt-4">Content Liability</h4>
          <p>
            We are not responsible for content appearing on your website. You
            agree to defend us against claims arising from your website.
          </p>

          <h4 className="mt-4">Your Privacy</h4>
          <p>Please read our Privacy Policy.</p>

          <h4 className="mt-4">Reservation of Rights</h4>
          <p>
            We reserve the right to request removal of all links or specific
            links to our website. By linking to A2 Labz, you agree to follow
            these terms.
          </p>

          <h4 className="mt-4">Disclaimer</h4>
          <p>
            To the maximum extent permitted by law, we exclude all
            representations, warranties, and conditions regarding our website.
            Nothing will limit liability for:
          </p>

          <ul>
            <li>Death or personal injury</li>
            <li>Fraud or fraudulent misrepresentation</li>
            <li>Anything not permitted to be excluded under law</li>
          </ul>

          <p>
            As long as the website and information are provided free of charge,
            we will not be liable for any loss or damage of any nature.
          </p>

          <div className="mt-5 mb-5">
            <hr />
            <p className="text-center">
              © {new Date().getFullYear()} A2 Labz. All Rights Reserved.
            </p>
          </div>
        </div>
        </div>
      </Div>
      
    </Translate>
  );
}
