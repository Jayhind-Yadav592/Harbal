import { Button, Card, PageHeroBanner, Reveal, Section, SectionHeading } from '../design-system';
import type { DesignSystemTheme } from '../design-system';
import type { SiteConfig } from '../config/siteConfig';

export interface TokensPreviewPageProps {
  config: SiteConfig;
  activeTheme: DesignSystemTheme;
  onSelectTheme: (themeId: string) => void;
  availableThemes: DesignSystemTheme[];
}

const TOKEN_SWATCHES = [
  { label: 'Page Primary', token: '--ds-color-bg-primary' },
  { label: 'Soft Sage Card', token: '--ds-color-bg-card-sage' },
  { label: 'Dark Forest', token: '--ds-color-bg-inverse' },
  { label: 'Deep Emerald', token: '--ds-color-bg-emerald' },
  { label: 'Gold CTA', token: '--ds-color-accent-primary' },
  { label: 'Leaf Accent', token: '--ds-color-accent-leaf' },
  { label: 'Text Primary', token: '--ds-color-text-primary' },
  { label: 'Text Secondary', token: '--ds-color-text-secondary' },
];

export function TokensPreviewPage({
  config,
  activeTheme,
  onSelectTheme,
  availableThemes,
}: TokensPreviewPageProps) {
  return (
    <>
      <PageHeroBanner config={config} title="Design Tokens" breadcrumbCurrent="Tokens" />

      <Section surface="secondary" padding="md">
        <Reveal preset="fade-up">
          <div className="ds-stack-md">
            <SectionHeading
              eyebrow="Multi-Site Configurability"
              title="Herba Tokens & Runtime Theme Switching"
              description="Every layout, card, button, and section reads from CSS custom properties so future websites can swap palettes, radii, and branding without component rewrites."
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {availableThemes.map((theme) => (
                <Button
                  key={theme.id}
                  variant={theme.id === activeTheme.id ? 'primary' : 'outline'}
                  size="sm"
                  aria-pressed={theme.id === activeTheme.id}
                  onClick={() => onSelectTheme(theme.id)}
                >
                  {theme.name}
                </Button>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      <Section surface="primary" padding="md">
        <div className="ds-stack-lg">
          <SectionHeading eyebrow="Color Tokens" title="Live CSS Custom Property Swatches" />
          <div className="ds-swatch-grid">
            {TOKEN_SWATCHES.map((swatch) => (
              <div key={swatch.token} className="ds-swatch">
                <div
                  className="ds-swatch__color"
                  style={{ backgroundColor: `var(${swatch.token})` }}
                />
                <div className="ds-swatch__info">
                  <strong>{swatch.label}</strong>
                  <span className="ds-swatch__token">{swatch.token}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section surface="secondary" padding="md">
        <div className="ds-stack-lg">
          <SectionHeading eyebrow="Component Matrix" title="Buttons & Card Variants" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Button variant="primary">Primary Gold</Button>
            <Button variant="secondary">Secondary Emerald</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </div>

          <div className="ds-grid ds-grid--cols-3">
            <Card variant="outlined">
              <Card.Body>
                <Card.Badge>Outlined</Card.Badge>
                <h3 className="ds-card__title">Outlined Card</h3>
                <p>Uses `--ds-color-bg-surface` and `--ds-color-border-subtle`.</p>
              </Card.Body>
            </Card>
            <Card variant="elevated">
              <Card.Body>
                <Card.Badge>Elevated</Card.Badge>
                <h3 className="ds-card__title">Elevated Card</h3>
                <p>Uses `--ds-shadow-sm` and `--ds-shadow-md` on hover.</p>
              </Card.Body>
            </Card>
            <Card variant="inverse">
              <Card.Body>
                <Card.Badge>Inverse</Card.Badge>
                <h3 className="ds-card__title">Inverse Card</h3>
                <p>Uses `--ds-color-bg-inverse` and `--ds-color-text-inverse`.</p>
              </Card.Body>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
