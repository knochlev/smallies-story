export type Locale = 'hu' | 'en'
export type Copy = Record<Locale, string>

export type StoryLocation = {
  id: string
  title: Copy
  body: Copy
  eyebrow: Copy
  accent: 'orange' | 'green' | 'blue'
  visual: string
}

export type StoryConfiguration = {
  id: string
  productId: string
  locales: readonly Locale[]
  fallbackLocale: Locale
  locations: readonly StoryLocation[]
  theme: ThemeConfiguration
  ctas: readonly CTADefinition[]
}

export type ThemeConfiguration = {
  id: string
  colors: { background: string; foreground: string; primary: string; secondary: string; accent: string }
  tone: 'warm' | 'human' | 'optimistic' | 'community-focused'
}

export type CTADefinition = {
  id: string
  label: Copy
  intent: 'continue' | 'share' | 'restart' | 'custom'
  outcome: 'next-location' | 'share' | 'restart' | 'host'
}

export type StoryState = {
  locationIndex: number
  locale: Locale
  completed: boolean
  milestones: readonly string[]
}
