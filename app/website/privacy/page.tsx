
import Link from "next/link";

import {
  PRIVACY_INTRO,
  PRIVACY_LAST_UPDATED,
  PRIVACY_SECTIONS,
  PRIVACY_CONTACT,
} from "./constants/privacy";

import "./privacy.scss";

export default function PrivacyPage() {
  const ContactIcon = PRIVACY_CONTACT.icon;

  return (
    <main className="privacyPage">
      <div className="privacyContainer">
        {/* Header */}
        <header className="privacyHeader">
          <span className="privacyBadge">Legal Information</span>

          <h1>
            Privacy <span>Policy</span>
          </h1>

          <p>{PRIVACY_INTRO.description}</p>

          <div className="privacyUpdated">
            Last Updated: <strong>{PRIVACY_LAST_UPDATED}</strong>
          </div>
        </header>

        {/* Privacy Sections */}
        <div className="privacyContent">
          {PRIVACY_SECTIONS.map((section) => {
            const Icon = section.icon;

            return (
              <section
                className="privacySection"
                key={section.id}
                id={section.id}
              >
                <div className="privacySectionHeading">
                  <div className="privacyIcon">
                    <Icon size={23} />
                  </div>

                  <h2>{section.title}</h2>
                </div>

                <div className="privacyText">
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

                  {section.footer && (
                    <p className="privacyFooterText">
                      {section.footer}
                    </p>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* Contact */}
        <section className="privacyContact">
          <div className="privacyContactIcon">
            <ContactIcon size={28} />
          </div>

          <div className="privacyContactContent">
            <h2>{PRIVACY_CONTACT.title}</h2>
            <p>{PRIVACY_CONTACT.description}</p>
          </div>

          <Link
            href={PRIVACY_CONTACT.href}
            className="privacyContactButton"
          >
            {PRIVACY_CONTACT.buttonLabel}
          </Link>
        </section>
      </div>
    </main>
  );
}
