import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import type { SiteConfig } from '../../config/siteConfig';
import { Container } from './Container';
import { Button } from '../ui/Button';
import { HerbaLeafIcon, SocialGlyph } from '../visuals/BotanicalVisuals';
import './SiteHeader.css';

export interface SiteHeaderProps {
  config: SiteConfig;
}

export function SiteHeader({ config }: SiteHeaderProps) {
  const { brand, header } = config;
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<string | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setPinnedDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setPinnedDropdown(null);
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="ds-header">
        <Container>
          <div className="ds-header__inner">
            <Link to="/" className="ds-brand-pill" aria-label={`${brand.name} Home`}>
              <span>{brand.name}</span>
              <HerbaLeafIcon size={18} />
            </Link>

            <nav ref={navRef} className="ds-header__nav" aria-label="Primary navigation">
              <ul className="ds-header__nav-list">
                {header.navItems.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const isDropdownOpen = openDropdown === item.label || pinnedDropdown === item.label;

                  if (!hasChildren) {
                    return (
                      <li key={item.to} className="ds-header__nav-item">
                        <NavLink to={item.to} className="ds-header__nav-link">
                          {item.label}
                        </NavLink>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={item.label}
                      className="ds-header__nav-item"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        className={`ds-header__nav-link ${isDropdownOpen ? 'ds-header__nav-link--open' : ''}`}
                        aria-expanded={isDropdownOpen}
                        aria-haspopup="true"
                        onClick={() =>
                          setPinnedDropdown((prev) => (prev === item.label ? null : item.label))
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronDown size={14} aria-hidden="true" />
                      </button>

                      {isDropdownOpen && item.children && (
                        <div className="ds-header__dropdown" role="menu">
                          {item.children.map((child) => (
                            <Link
                              key={child.to}
                              to={child.to}
                              className="ds-header__dropdown-link"
                              role="menuitem"
                              onClick={() => {
                                setOpenDropdown(null);
                                setPinnedDropdown(null);
                              }}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="ds-header__actions">
              <div className="ds-header__socials" aria-label="Social links">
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

              {header.cta && (
                <Button
                  to={header.cta.to}
                  size="sm"
                  className="ds-header__cta"
                  iconRight={<ArrowRight size={15} />}
                >
                  {header.cta.label}
                </Button>
              )}

              <button
                ref={menuButtonRef}
                type="button"
                className="ds-header__menu-btn"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="ds-mobile-drawer"
                onClick={() => setMobileOpen(true)}
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {mobileOpen && (
        <div
          className="ds-drawer-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }
          }}
        >
          <div
            id="ds-mobile-drawer"
            className="ds-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="ds-drawer__top">
              <span className="ds-brand-pill">
                <span>{brand.name}</span>
                <HerbaLeafIcon size={18} />
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="ds-header__menu-btn"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className="ds-drawer__nav" aria-label="Mobile navigation links">
              {header.navItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = expandedMobileGroup === item.label;

                if (!hasChildren) {
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className="ds-drawer__link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  );
                }

                return (
                  <div key={item.label}>
                    <button
                      type="button"
                      className="ds-drawer__link"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedMobileGroup((prev) =>
                          prev === item.label ? null : item.label,
                        )
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronDown size={18} aria-hidden="true" />
                    </button>

                    {isExpanded && item.children && (
                      <div className="ds-drawer__subnav">
                        {item.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className="ds-drawer__sublink"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="ds-drawer__footer">
              <div className="ds-drawer__socials">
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
              {header.cta && (
                <Button
                  to={header.cta.to}
                  fullWidth
                  iconRight={<ArrowRight size={16} />}
                  onClick={() => setMobileOpen(false)}
                >
                  {header.cta.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
