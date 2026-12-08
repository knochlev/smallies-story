import { story } from './story'
import type { StoryConfiguration } from './contracts'

export const smalliesConfig: StoryConfiguration = {
  id: 'smallies-community-story',
  productId: 'smallies',
  locales: ['hu', 'en'],
  fallbackLocale: 'hu',
  locations: story.steps.map((step) => ({
    id: step.id,
    title: step.title,
    body: step.body,
    eyebrow: step.eyebrow,
    accent: step.accent,
    visual: step.visual,
  })),
  theme: {
    id: 'smallies-warm-community',
    tone: 'community-focused',
    colors: { background: '#fffaf2', foreground: '#26352f', primary: '#e8793f', secondary: '#2f8f6d', accent: '#38a7d6' },
  },
  ctas: [
    { id: 'continue', label: { hu: 'Tovább', en: 'Continue' }, intent: 'continue', outcome: 'next-location' },
    { id: 'share', label: story.cta.share, intent: 'share', outcome: 'share' },
    { id: 'restart', label: story.cta.restart, intent: 'restart', outcome: 'restart' },
    { id: 'primary', label: story.cta.label, intent: 'custom', outcome: 'host' },
  ],
}
