import { createContext, useContext, type ReactNode } from 'react';

export interface SsrHeadPayload {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: 'index, follow' | 'noindex, nofollow';
  ogType: 'website' | 'product' | 'article';
  ogImage: string;
  schemas: Array<Record<string, unknown>>;
}

export interface SsrHeadCollector {
  head: SsrHeadPayload | null;
}

const SsrHeadContext = createContext<SsrHeadCollector | null>(null);

export function SsrHeadProvider({
  collector,
  children,
}: {
  collector: SsrHeadCollector;
  children: ReactNode;
}) {
  return <SsrHeadContext.Provider value={collector}>{children}</SsrHeadContext.Provider>;
}

export function useSsrHeadCollector(): SsrHeadCollector | null {
  return useContext(SsrHeadContext);
}
