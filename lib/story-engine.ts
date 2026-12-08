import type { CTADefinition, Locale, StoryConfiguration, StoryState } from './contracts'

export type EngineEffect = { kind: 'share' | 'host'; key: string }

export class StoryEngine {
  private readonly config: StoryConfiguration
  private current: StoryState

  constructor(config: StoryConfiguration) {
    this.config = config
    this.current = this.initialState()
  }

  get state() { return this.current }
  get location() { return this.config.locations[this.current.locationIndex] }
  get total() { return this.config.locations.length }
  get theme() { return this.config.theme }

  start(locale = this.config.fallbackLocale) {
    this.current = { ...this.initialState(), locale }
    return this.current
  }

  next() {
    const nextIndex = Math.min(this.total - 1, this.current.locationIndex + 1)
    this.current = this.advance(nextIndex)
    return this.current
  }

  back() {
    this.current = this.advance(Math.max(0, this.current.locationIndex - 1))
    return this.current
  }

  restart() { return this.start(this.current.locale) }

  setLocale(locale: Locale) {
    if (this.config.locales.includes(locale)) this.current = { ...this.current, locale }
    return this.current
  }

  invokeCTA(id: string): EngineEffect | undefined {
    const cta = this.config.ctas.find((item) => item.id === id)
    if (!cta) return undefined
    if (cta.outcome === 'restart') this.restart()
    if (cta.outcome === 'share') return { kind: 'share', key: cta.id }
    if (cta.outcome === 'host') return { kind: 'host', key: cta.id }
    if (cta.outcome === 'next-location') this.next()
    return undefined
  }

  serialize() { return JSON.stringify(this.current) }

  restore(serialized: string) {
    const restored = JSON.parse(serialized) as StoryState
    this.current = restored
    return this.current
  }

  private initialState(): StoryState { return { locationIndex: 0, locale: this.config.fallbackLocale, completed: false, milestones: [] } }

  private advance(locationIndex: number): StoryState {
    const location = this.config.locations[locationIndex]
    const milestones = this.current.milestones.includes(location.id) ? this.current.milestones : [...this.current.milestones, location.id]
    return { ...this.current, locationIndex, milestones, completed: locationIndex === this.total - 1 }
  }
}
