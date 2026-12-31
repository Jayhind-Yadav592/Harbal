import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import type { SiteConfig } from '../../config/siteConfig';
import { Container } from './Container';
import { BotanicalBackground } from './BotanicalBackground';
import { Button } from '../ui/Button';
import { HerbaLeafIcon, SocialGlyph } from '../visuals/BotanicalVisuals';
import vanmoolHeroImg from '../../assets/products/vanmool-shilajit-hero.png';
import './SiteFooter.css';

export interface SiteFooterProps {
  config: SiteConfig;
}

export function SiteFooter({ config }: SiteFooterProps) {
  const { brand, header, footer } = config;
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="ds-footer-wrap">
      <footer className="ds-footer ds-botanical-surface">
        <BotanicalBackground variant="canopy" />
        <Container className="ds-botanical-content">
          <div className="ds-footer__newsletter">
            <div className="ds-footer__newsletter-copy">
              <h2 className="ds-footer__newsletter-title">{footer.newsletterTitle}</h2>
              <form className="ds-footer__newsletter-form" onSubmit={handleNewsletter}>
                <label htmlFor="ds-newsletter-email" className="ds-sr-only">
                  Email address
                </label>
                <input
                  id="ds-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={footer.newsletterPlaceholder}
                  className="ds-footer__newsletter-input"
                />
                <Button type="submit" size="sm">
                  {footer.newsletterButton}
                </Button>
              </form>
              {subscribed && (
                <p className="ds-footer__newsletter-status" role="status">
                  Subscribed! Wellness updates will arrive in your inbox.
                </p>
              )}
            </div>

            <div className="ds-footer__newsletter-art">
              <img
                src={vanmoolHeroImg}
                alt="VANMOOL SHILAJIT 60 Capsules bottle"
                className="ds-footer__newsletter-photo"
              />
            </div>
          </div>

          <div className="ds-footer__grid">
            <div className="ds-footer__brand-block">
              <Link to="/" className="ds-brand-pill" aria-label={`${brand.name} Home`}>
                <span>{brand.name}</span>
                <HerbaLeafIcon size={18} />
              </Link>
              <p className="ds-footer__description">{footer.description}</p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {header.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    className="ds-social-square"
                    aria-label={social.label}
                  >
                    <SocialGlyph id={social.id} />
                  </a>
                ))}
              </div>
            </div>

            {footer.columns.map((column) => (
              <div key={column.heading}>
                <h3 className="ds-footer__heading">{column.heading}</h3>
                <ul className="ds-footer__list">
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.label}`}>
                      <Link to={link.to} className="ds-footer__link">
                        <span className="ds-footer__bullet" aria-hidden="true">
                          <ArrowRight size={10} strokeWidth={2.75} />
                        </span>
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="ds-footer__heading">Visit Us</h3>
              <div className="ds-footer__contact-list">
                <div className="ds-footer__contact-item">
                  <span className="ds-footer__contact-icon" aria-hidden="true">
                    <Phone size={15} />
                  </span>
                  <div>
                    <span className="ds-footer__contact-label">Contact Us</span>
                    <span className="ds-footer__contact-val">{footer.contact.phone}</span>
                  </div>
                </div>
                <div className="ds-footer__contact-item">
                  <span className="ds-footer__contact-icon" aria-hidden="true">
                    <Mail size={15} />
                  </span>
                  <div>
                    <span className="ds-footer__contact-label">Email us</span>
                    <span className="ds-footer__contact-val">{footer.contact.email}</span>
                  </div>
                </div>
                <div className="ds-footer__contact-item">
                  <span className="ds-footer__contact-icon" aria-hidden="true">
                    <MapPin size={15} />
                  </span>
                  <div>
                    <span className="ds-footer__contact-label">Visit Us</span>
                    <span className="ds-footer__contact-val">{footer.contact.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="ds-footer__bottom">
            <p>
              {footer.copyrightOwner}, {footer.copyrightYear} &copy; All Rights Reserved
            </p>
            <div className="ds-footer__legal">
              {footer.legalLinks.map((link, idx) => (
                <span key={link.to} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                  {idx > 0 && <span className="ds-footer__legal-sep" aria-hidden="true">|</span>}
                  <Link to={link.to} className="ds-footer__link">
                    {link.label}
                  </Link>
                </span>
              ))}
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
