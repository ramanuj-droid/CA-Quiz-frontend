
import Link from "next/link";

import {
  TERMS_INTRO,
  TERMS_LAST_UPDATED,
  TERMS_SECTIONS,
  TERMS_CONTACT,
} from "./constants/terms";

import "./terms.scss";

export default function TermsPage() {
  const ContactIcon = TERMS_CONTACT.icon;

  return (
    <main className="termsPage">
      <div className="termsContainer">
        {/* Header */}
        <header className="termsHeader">
          <span className="termsBadge">Legal Information</span>

          <h1>
            {TERMS_INTRO.title.split(" ")[0]}{" "}
            <span> & Conditions</span>
          </h1>

          <p>{TERMS_INTRO.description}</p>

          <div className="termsUpdated">
            Last Updated: <strong>{TERMS_LAST_UPDATED}</strong>
          </div>
        </header>

        {/* Terms Content */}
        <div className="termsContent">
          {TERMS_SECTIONS.map((section) => {
            const Icon = section.icon;

            return (
              <section
                className="termsSection"
                key={section.id}
                id={section.id}
              >
                <div className="termsSectionHeading">
                  <div className="termsIcon">
                    <Icon size={23} />
                  </div>

                  <h2>{section.title}</h2>
                </div>

                <div className="termsText">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet, index) => (
                        <li key={index}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* Contact Section */}
        <section className="termsContact">
          <div className="termsContactIcon">
            <ContactIcon size={28} />
          </div>

          <div className="termsContactContent">
            <h2>{TERMS_CONTACT.title}</h2>
            <p>{TERMS_CONTACT.description}</p>
          </div>

          <Link
            href={TERMS_CONTACT.href}
            className="termsContactButton"
          >
            {TERMS_CONTACT.buttonLabel}
          </Link>
        </section>
      </div>
    </main>
  );
}
