import { PageHeroBanner } from '../design-system';
import type { SiteConfig } from '../config/siteConfig';
import {
  BlogSection,
  CraftedLivingSection,
  StoryTimelineSection,
  TeamSection,
} from '../components/sections/HerbaSections';

export function AboutPage({ config }: { config: SiteConfig }) {
  return (
    <>
      <PageHeroBanner config={config} title="About Us" breadcrumbCurrent="About us" />

      <CraftedLivingSection />
      <StoryTimelineSection />
      <TeamSection />
      <BlogSection />
    </>
  );
}
