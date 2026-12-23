"use client";
import { Translate } from '@/app/i18n';
import Div from "@/app/ui/Div";
import Spacing from "@/app/ui/Spacing";

export default function PrivacyPage() {
  return (
    <Translate>
      <Div className="container"></Div>
      <Div className="cs-gradient_bg_1 cs-shape_wrap_6">
        <Div className="cs-shape_2"></Div>
        <Div className="cs-shape_2"></Div>
        <Div className="container">
          <Spacing lg="145" md="80" />
          <h1 className="cs-font_38 text-center">Privacy Policy</h1>

          <div>
            <div className="container py-5">
              <div className="row justify-content-center">
                <div className="col-lg-10">
                  <p>
                    <strong>Effective Date:</strong> 10/1/2025
                  </p>
                  <p>
                    <strong>Last Updated:</strong> 10/1/2025
                  </p>

                  <p>
                    At <strong>A2 Labz</strong>, protecting your privacy and
                    personal data is our highest priority. We are committed to
                    processing your personal data in compliance with the GDPR
                    and all other applicable data protection laws.
                  </p>

                  <p>
                    <strong>In this Policy:</strong>
                  </p>
                  <ul>
                    <li>
                      <strong>"we," "us," "our"</strong> refer to A2 Labz.
                    </li>
                    <li>
                      <strong>"you," "your"</strong> refer to individuals whose
                      data we process.
                    </li>
                  </ul>

                  <p>
                    Please carefully review this Privacy Policy before using our
                    website or providing your data. By accessing our services,
                    you agree to this Policy.
                  </p>

                  {/* 1. Data Controller */}
                  <h3 className="mt-5">1. Data Controller Information</h3>
                  <p>
                    The data controller responsible for your personal data is:
                  </p>
                  <p>
                    <strong>A2 Labz</strong>
                  </p>
                  <p>Email: dpo@a2labz.com</p>
                  <p>Phone: +94 75 220 3374</p>
                  <p>
                    Address: No. 166/16, Elvitigala Mw, Colombo - 8, Sri Lanka
                  </p>

                  {/* 2. Types of Data */}
                  <h3 className="mt-5">2. Types of Personal Data We Collect</h3>
                  <ul>
                    <li>
                      Contact Information: Full names, email addresses, and
                      phone numbers.
                    </li>
                    <li>
                      Business Information: Company names, job titles, and
                      website URLs.
                    </li>
                    <li>
                      Recruitment Data: CVs, LinkedIn profiles, NIC numbers,
                      qualifications.
                    </li>
                    <li>
                      Voluntary Data: Any additional information you provide
                      through forms or communication.
                    </li>
                  </ul>

                  {/* 3. Lawful Basis */}
                  <h3 className="mt-5">3. Lawful Basis for Data Processing</h3>
                  <ul>
                    <li>
                      <strong>Contractual Obligation:</strong> To deliver
                      requested services or respond to inquiries.
                    </li>
                    <li>
                      <strong>Legitimate Interests:</strong> For business
                      operations and improving services.
                    </li>
                    <li>
                      <strong>Legal Obligation:</strong> Compliance with
                      applicable laws.
                    </li>
                    <li>
                      <strong>Consent:</strong> For marketing or optional
                      communications.
                    </li>
                  </ul>

                  {/* 4. Purpose */}
                  <h3 className="mt-5">
                    4. Purposes of Processing Personal Data
                  </h3>
                  <ul>
                    <li>Service delivery and improvement</li>
                    <li>Communication and support</li>
                    <li>Recruitment evaluation</li>
                    <li>Event management</li>
                    <li>Marketing (only with your consent)</li>
                  </ul>

                  {/* 5. Data Retention */}
                  <h3 className="mt-5">5. Data Retention</h3>
                  <ul>
                    <li>General inquiries: 12 months</li>
                    <li>Recruitment data: 12 months</li>
                    <li>Event participation: 12 months post-event</li>
                    <li>Legal obligations: Retained as required by law</li>
                  </ul>

                  <p>
                    After the retention period, your data is securely deleted or
                    anonymized.
                  </p>

                  {/* 6. Sharing Data */}
                  <h3 className="mt-5">6. Sharing Your Personal Data</h3>
                  <ul>
                    <li>Service Providers acting on our behalf</li>
                    <li>Regulatory authorities where required by law</li>
                  </ul>

                  <p>
                    <strong>We do not sell your data.</strong>
                  </p>

                  {/* 7. GDPR Rights */}
                  <h3 className="mt-5">7. Your Rights Under GDPR</h3>
                  <ul>
                    <li>Right of Access</li>
                    <li>Right to Rectification</li>
                    <li>Right to Erasure</li>
                    <li>Right to Restrict Processing</li>
                    <li>Right to Data Portability</li>
                    <li>Right to Object</li>
                    <li>Right to Withdraw Consent</li>
                  </ul>

                  <p>
                    To exercise your rights, email:{" "}
                    <strong>dpo@a2labz.com</strong>
                  </p>

                  {/* 8. Security */}
                  <h3 className="mt-5">8. Data Security</h3>
                  <ul>
                    <li>SSL encryption</li>
                    <li>Access controls</li>
                    <li>Continuous security monitoring</li>
                  </ul>

                  <p>
                    While we maintain strong security, no method of internet
                    transmission is fully secure. Please exercise caution when
                    sharing data online.
                  </p>

                  {/* 9. Cookies */}
                  <h3 className="mt-5">9. Cookies and Tracking Technologies</h3>
                  <ul>
                    <li>Necessary Cookies</li>
                    <li>Analytical Cookies</li>
                  </ul>

                  <p>
                    You can manage cookie preferences via your browser settings.
                  </p>

                  {/* 10. Data Breach */}
                  <h3 className="mt-5">10. Notification of Data Breaches</h3>
                  <ul>
                    <li>
                      We notify you promptly if a breach risks your rights
                    </li>
                    <li>We notify authorities within 72 hours</li>
                  </ul>

                  {/* 11. Third-Party Links */}
                  <h3 className="mt-5">11. Third-Party Links</h3>
                  <p>
                    Our website may contain links to external websites. We are
                    not responsible for third-party privacy practices.
                  </p>

                  {/* 12. Changes */}
                  <h3 className="mt-5">12. Changes to This Policy</h3>
                  <p>
                    We may update this Policy periodically. Updates will be
                    posted on this page with a revised date.
                  </p>

                  {/* 13. Governing Law */}
                  <h3 className="mt-5">13. Governing Law</h3>
                  <p>
                    This Policy is governed by the GDPR, the Sri Lankan Personal
                    Data Protection Act No. 9 of 2022, and the Saudi Arabia
                    Personal Data Protection Law (PDPL) issued by Royal Decree
                    M/19 and enforced by the Saudi Data & Artificial
                    Intelligence Authority (SDAIA).
                  </p>
                  <p>
                    The PDPL applies to all personal data processing activities
                    performed within the Kingdom of Saudi Arabia and to personal
                    data of individuals located in Saudi Arabia even if the
                    processing occurs outside the Kingdom.
                  </p>

                  {/* Contact */}
                  <h3 className="mt-5">Contact Us</h3>

                  <p>
                    <strong>Information Security Officer (ISO):</strong>
                    <br />
                    Email: infosec@a2labz.com
                    <br />
                    Phone: +94 76 6611917
                  </p>

                  <p>
                    <strong>Data Protection Officer (DPO):</strong>
                    <br />
                    Email: dpo@a2labz.com
                    <br />
                    Phone: +94 75 220 3374
                  </p>

                  <p>
                    <strong>
                      Middle East Information Security Representative:
                    </strong>
                    <br />
                    Email: dpo@a2labz.com
                    <br />
                    Phone: +966533804575
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Div>
      </Div>
    </Translate>
  );
}
