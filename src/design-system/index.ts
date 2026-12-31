export { ThemeProvider, useDesignSystemTheme, applyThemeTokens, defaultNeutralTheme } from './theme';
export type { DesignSystemTheme, DesignSystemTokens, ThemeProviderProps } from './theme';

export { Container } from '../components/layout/Container';
export type { ContainerProps, ContainerWidth } from '../components/layout/Container';

export { Section } from '../components/layout/Section';
export type { SectionProps, SectionSurface, SectionPadding } from '../components/layout/Section';

export { SiteHeader } from '../components/layout/SiteHeader';
export type { SiteHeaderProps } from '../components/layout/SiteHeader';

export { SiteFooter } from '../components/layout/SiteFooter';
export type { SiteFooterProps } from '../components/layout/SiteFooter';

export { PageShell, PageHeroBanner } from '../components/layout/PageShell';
export type { PageShellProps, PageHeroBannerProps } from '../components/layout/PageShell';

export { BotanicalBackground } from '../components/layout/BotanicalBackground';
export type { BotanicalBackgroundProps, BotanicalVariant } from '../components/layout/BotanicalBackground';

export { Button } from '../components/ui/Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from '../components/ui/Button';

export { Card } from '../components/ui/Card';
export type { CardProps, CardMediaProps, CardVariant } from '../components/ui/Card';

export { PlaceholderMedia } from '../components/ui/PlaceholderMedia';
export type { PlaceholderMediaProps } from '../components/ui/PlaceholderMedia';

export { SectionHeading } from '../components/ui/SectionHeading';
export type { SectionHeadingProps } from '../components/ui/SectionHeading';

export { Reveal } from '../components/motion/Reveal';
export type { RevealProps, RevealPreset } from '../components/motion/Reveal';

export { StaggerGroup } from '../components/motion/StaggerGroup';
export type { StaggerGroupProps } from '../components/motion/StaggerGroup';

export { Parallax } from '../components/motion/Parallax';
export type { ParallaxProps } from '../components/motion/Parallax';

export { useReveal } from '../hooks/useReveal';
export { useScrollHeader } from '../hooks/useScrollHeader';
export { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
