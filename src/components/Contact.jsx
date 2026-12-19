import { useState } from "react";
import { ArrowIcon, CopyIcon } from "./Icons.jsx";
import SectionHeading from "./SectionHeading.jsx";

const contactItems = [
  { label: "EMAIL", value: "adelegnnega21@gmail.com", type: "email" },
  { label: "PHONE", value: "+251 990 262 153", type: "phone" },
];

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyToClipboard(value, label) {
    if (!navigator.clipboard?.writeText) {
      setCopyStatus("Clipboard access is unavailable. Select the contact text to copy it.");
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied to clipboard.`);
    } catch {
      setCopyStatus(`Could not copy ${label.toLowerCase()}. Select the text to copy it.`);
    }
  }

  return (
    <section className="content-section contact-section" id="contact">
      <div className="page-width contact-layout">
        <div className="contact-intro">
          <SectionHeading
            eyebrow="CONTACT"
            number="05"
            title={<>Let’s make something useful<span>.</span></>}
          >
            <p className="section-description">
              Have a question, a project idea, or just want to connect? I’d be
              happy to hear from you.
            </p>
          </SectionHeading>
          <a className="button button-primary" href="mailto:adelegnnega21@gmail.com">
            Send an email <ArrowIcon diagonal />
          </a>
        </div>

        <div className="contact-list">
          {contactItems.map((item) => (
            <div className="contact-item" key={item.type}>
              <div>
                <p className="contact-label">{item.label}</p>
                <a
                  className="contact-value"
                  href={item.type === "email" ? `mailto:${item.value}` : `tel:${item.value.replace(/\s/g, "")}`}
                >
                  {item.value}
                </a>
              </div>
              <button
                aria-label={`Copy ${item.label.toLowerCase()}`}
                className="copy-button"
                onClick={() => copyToClipboard(item.value, item.label)}
                type="button"
              >
                <CopyIcon />
                <span>Copy</span>
              </button>
            </div>
          ))}
          <a
            className="contact-item github-contact"
            href="https://github.com/adelegn-nega"
            rel="noreferrer"
            target="_blank"
          >
            <div>
              <p className="contact-label">GITHUB</p>
              <span className="contact-value">github.com/adelegn-nega</span>
            </div>
            <ArrowIcon diagonal />
          </a>
          <p aria-live="polite" className="copy-status">{copyStatus}</p>
        </div>
      </div>
    </section>
  );
}
