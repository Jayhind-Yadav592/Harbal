import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Mail, MapPin, Phone } from 'lucide-react';
import { Button, PageHeroBanner, Reveal, Section } from '../design-system';
import type { SiteConfig } from '../config/siteConfig';
import { QUALITY_CHECKLIST } from '../config/herbaData';
import { getCatalogProductBySlug, getCategoryById } from '../config/catalogData';
import { HerbaEyebrow } from '../components/sections/HerbaSections';

export function ContactPage({ config }: { config: SiteConfig }) {
  const [searchParams] = useSearchParams();
  const initialProductParam = searchParams.get('product');
  const initialSize = searchParams.get('size');
  const rawQty = Number(searchParams.get('qty'));
  const initialQty = Number.isFinite(rawQty) && rawQty >= 1 ? Math.floor(rawQty) : 1;
  const matchedProduct = initialProductParam
    ? getCatalogProductBySlug(initialProductParam)
    : undefined;
  const matchedCategory = matchedProduct ? getCategoryById(matchedProduct.categoryId) : undefined;
  const defaultMessage = matchedProduct
    ? `Wholesale quote inquiry for ${initialQty} × ${config.brand.name} ${matchedProduct.name} (${matchedProduct.packSize}, Category: ${matchedCategory?.title ?? matchedProduct.categoryId}, Ref: ${matchedProduct.slug}).`
    : initialProductParam
      ? `Wholesale inquiry for ${initialQty} × ${config.brand.name} ${initialProductParam}${initialSize ? ` (${initialSize})` : ''}.`
      : '';
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeroBanner config={config} title="Contact" breadcrumbCurrent="Contact" />

      <Section surface="primary" padding="md">
        <div className="hb-contact-top">
          <Reveal preset="fade-right">
            <div className="ds-stack-md">
              <HerbaEyebrow label="Clean & Trusted Formula" />
              <h2>Only the Best Botanicals</h2>
              <p className="hb-muted">
                Reach out to our team for product inquiries, order support, or wholesale questions.
              </p>
              <ul className="hb-checklist">
                {QUALITY_CHECKLIST.map((item) => (
                  <li key={item}>
                    <span className="hb-check-dot" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="ds-footer__contact-list" style={{ paddingTop: '0.75rem' }}>
                <div className="ds-footer__contact-item">
                  <span className="ds-footer__contact-icon" aria-hidden="true">
                    <Phone size={15} />
                  </span>
                  <div>
                    <span className="ds-footer__contact-label" style={{ color: 'var(--ds-color-text-secondary)' }}>
                      Contact Us
                    </span>
                    <span className="ds-footer__contact-val" style={{ color: 'var(--ds-color-text-primary)' }}>
                      {config.footer.contact.phone}
                    </span>
                  </div>
                </div>
                <div className="ds-footer__contact-item">
                  <span className="ds-footer__contact-icon" aria-hidden="true">
                    <Mail size={15} />
                  </span>
                  <div>
                    <span className="ds-footer__contact-label" style={{ color: 'var(--ds-color-text-secondary)' }}>
                      Email us
                    </span>
                    <span className="ds-footer__contact-val" style={{ color: 'var(--ds-color-text-primary)' }}>
                      {config.footer.contact.email}
                    </span>
                  </div>
                </div>
                <div className="ds-footer__contact-item">
                  <span className="ds-footer__contact-icon" aria-hidden="true">
                    <MapPin size={15} />
                  </span>
                  <div>
                    <span className="ds-footer__contact-label" style={{ color: 'var(--ds-color-text-secondary)' }}>
                      Visit Us
                    </span>
                    <span className="ds-footer__contact-val" style={{ color: 'var(--ds-color-text-primary)' }}>
                      {config.footer.contact.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal preset="fade-left" delayMs={100}>
            <div className="hb-emerald-card">
              <div className="ds-stack-md">
                <h2>Let&apos;s Get in Touch</h2>
                <p className="hb-emerald-card__desc">
                  Send us a message and our advisors will respond within one business day.
                </p>
                {matchedProduct && (
                  <div className="ds-status-banner" role="note">
                    Product Inquiry Pre-Filled: <strong>{matchedProduct.name}</strong> ({matchedProduct.packSize}) &middot; Qty: <strong>{initialQty}</strong>
                  </div>
                )}
              </div>

              <form className="ds-form" onSubmit={handleSubmit}>
                <div className="hb-contact-name-row">
                  <div className="ds-field">
                    <label htmlFor="contact-first-name">
                      First Name <span style={{ color: 'var(--ds-color-accent-primary)' }}>*</span>
                    </label>
                    <input
                      id="contact-first-name"
                      name="firstName"
                      type="text"
                      className="ds-input"
                      required
                    />
                  </div>
                  <div className="ds-field">
                    <label htmlFor="contact-last-name">
                      Last Name <span style={{ color: 'var(--ds-color-accent-primary)' }}>*</span>
                    </label>
                    <input
                      id="contact-last-name"
                      name="lastName"
                      type="text"
                      className="ds-input"
                      required
                    />
                  </div>
                </div>

                <div className="ds-field">
                  <label htmlFor="contact-email">
                    Email Address <span style={{ color: 'var(--ds-color-accent-primary)' }}>*</span>
                  </label>
                  <input id="contact-email" name="email" type="email" className="ds-input" required />
                </div>

                <div className="ds-field">
                  <label htmlFor="contact-message">
                    Message <span style={{ color: 'var(--ds-color-accent-primary)' }}>*</span>
                  </label>
                  <textarea
                    key={defaultMessage}
                    id="contact-message"
                    name="message"
                    className="ds-textarea"
                    defaultValue={defaultMessage}
                    required
                  />
                </div>

                <div>
                  <Button type="submit">Send Message</Button>
                </div>

                {submitted && (
                  <div className="ds-status-banner" role="status">
                    Thank you! Your inquiry has been recorded locally.
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
