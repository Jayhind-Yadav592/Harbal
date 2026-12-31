import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';

export interface DesignSystemTokens {
  colors?: Partial<{
    bgPrimary: string;
    bgSecondary: string;
    bgSurface: string;
    bgInverse: string;
    bgBotanicalEdge: string;
    bgBotanicalTeal: string;
    bgBotanicalCanopy: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textInverse: string;
    textInverseMuted: string;
    accentPrimary: string;
    accentPrimaryHover: string;
    accentPrimaryContrast: string;
    accentSecondary: string;
    accentSecondaryHover: string;
    accentSecondaryContrast: string;
    borderSubtle: string;
    borderStrong: string;
    focusRing: string;
  }>;
  typography?: Partial<{
    fontDisplay: string;
    fontBody: string;
    fontMono: string;
    h1: string;
    h2: string;
    h3: string;
    h4: string;
    bodyLg: string;
    body: string;
    sm: string;
    eyebrow: string;
    button: string;
    nav: string;
  }>;
  layout?: Partial<{
    containerMax: string;
    containerNarrow: string;
    containerGutter: string;
    headerHeight: string;
    gridGap: string;
    radiusSm: string;
    radiusMd: string;
    radiusLg: string;
    radiusPill: string;
  }>;
  motion?: Partial<{
    durationFast: string;
    durationBase: string;
    durationSlow: string;
    easeStandard: string;
    easeUi: string;
    distance: string;
    stagger: string;
  }>;
}

export interface DesignSystemTheme {
  id: string;
  name: string;
  tokens: DesignSystemTokens;
}

const TOKEN_CSS_MAP: Record<string, string> = {
  // Colors
  'colors.bgPrimary': '--ds-color-bg-primary',
  'colors.bgSecondary': '--ds-color-bg-secondary',
  'colors.bgSurface': '--ds-color-bg-surface',
  'colors.bgInverse': '--ds-color-bg-inverse',
  'colors.bgBotanicalEdge': '--ds-color-bg-botanical-edge',
  'colors.bgBotanicalTeal': '--ds-color-bg-botanical-teal',
  'colors.bgBotanicalCanopy': '--ds-color-bg-botanical-canopy',
  'colors.textPrimary': '--ds-color-text-primary',
  'colors.textSecondary': '--ds-color-text-secondary',
  'colors.textMuted': '--ds-color-text-muted',
  'colors.textInverse': '--ds-color-text-inverse',
  'colors.textInverseMuted': '--ds-color-text-inverse-muted',
  'colors.accentPrimary': '--ds-color-accent-primary',
  'colors.accentPrimaryHover': '--ds-color-accent-primary-hover',
  'colors.accentPrimaryContrast': '--ds-color-accent-primary-contrast',
  'colors.accentSecondary': '--ds-color-accent-secondary',
  'colors.accentSecondaryHover': '--ds-color-accent-secondary-hover',
  'colors.accentSecondaryContrast': '--ds-color-accent-secondary-contrast',
  'colors.borderSubtle': '--ds-color-border-subtle',
  'colors.borderStrong': '--ds-color-border-strong',
  'colors.focusRing': '--ds-color-focus-ring',

  // Typography
  'typography.fontDisplay': '--ds-font-display',
  'typography.fontBody': '--ds-font-body',
  'typography.fontMono': '--ds-font-mono',
  'typography.h1': '--ds-text-h1',
  'typography.h2': '--ds-text-h2',
  'typography.h3': '--ds-text-h3',
  'typography.h4': '--ds-text-h4',
  'typography.bodyLg': '--ds-text-body-lg',
  'typography.body': '--ds-text-body',
  'typography.sm': '--ds-text-sm',
  'typography.eyebrow': '--ds-text-eyebrow',
  'typography.button': '--ds-text-button',
  'typography.nav': '--ds-text-nav',

  // Layout
  'layout.containerMax': '--ds-container-max',
  'layout.containerNarrow': '--ds-container-narrow',
  'layout.containerGutter': '--ds-container-gutter',
  'layout.headerHeight': '--ds-header-height',
  'layout.gridGap': '--ds-grid-gap',
  'layout.radiusSm': '--ds-radius-sm',
  'layout.radiusMd': '--ds-radius-md',
  'layout.radiusLg': '--ds-radius-lg',
  'layout.radiusPill': '--ds-radius-pill',

  // Motion
  'motion.durationFast': '--ds-motion-duration-fast',
  'motion.durationBase': '--ds-motion-duration-base',
  'motion.durationSlow': '--ds-motion-duration-slow',
  'motion.easeStandard': '--ds-motion-ease-standard',
  'motion.easeUi': '--ds-motion-ease-ui',
  'motion.distance': '--ds-motion-distance',
  'motion.stagger': '--ds-motion-stagger',
};

/**
 * Applies a theme token object to the target HTMLElement (defaults to document.documentElement).
 * Returns a cleanup callback that removes any overridden inline CSS variables.
 */
export function applyThemeTokens(
  tokens: DesignSystemTokens,
  target: HTMLElement = document.documentElement,
): () => void {
  const appliedVars: string[] = [];

  const sections = Object.entries(tokens) as Array<[string, Record<string, string | undefined> | undefined]>;
  for (const [group, entries] of sections) {
    if (!entries) continue;
    for (const [key, value] of Object.entries(entries)) {
      if (!value) continue;
      const cssVar = TOKEN_CSS_MAP[`${group}.${key}`];
      if (cssVar) {
        target.style.setProperty(cssVar, value);
        appliedVars.push(cssVar);
      }
    }
  }

  return () => {
    for (const cssVar of appliedVars) {
      target.style.removeProperty(cssVar);
    }
  };
}

export const defaultNeutralTheme: DesignSystemTheme = {
  id: 'neutral-placeholder',
  name: 'Neutral Starter (Pending Herba Reference)',
  tokens: {},
};

const ThemeContext = createContext<DesignSystemTheme>(defaultNeutralTheme);

export interface ThemeProviderProps {
  theme?: DesignSystemTheme;
  children: ReactNode;
}

export function ThemeProvider({ theme = defaultNeutralTheme, children }: ThemeProviderProps) {
  useEffect(() => {
    return applyThemeTokens(theme.tokens);
  }, [theme]);

  const value = useMemo(() => theme, [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useDesignSystemTheme(): DesignSystemTheme {
  return useContext(ThemeContext);
}
