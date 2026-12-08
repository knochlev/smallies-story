'use client'

import { useEffect, useMemo, useState } from 'react'
import { story, type Locale, type StoryStep } from '../lib/story'
import { smalliesConfig } from '../lib/smallies-config'
import { StoryEngine } from '../lib/story-engine'

const STORAGE_KEY = 'smallies-story-progress'
const LOCALE_KEY = 'smallies-story-locale'

function copy(value: { hu: string; en: string }, locale: Locale) {
  return value[locale]
}

export default function Home() {
  const [engine] = useState(() => new StoryEngine(smalliesConfig))
  const [state, setState] = useState(() => engine.start('hu'))
  const [copied, setCopied] = useState(false)
  const locale = state.locale
  const step = state.locationIndex
  const current = story.steps[step]
  const total = engine.total

  useEffect(() => {
    const savedLocale = window.localStorage.getItem(LOCALE_KEY)
    const savedStep = Number(window.localStorage.getItem(STORAGE_KEY))
    const restoredLocale = savedLocale === 'hu' || savedLocale === 'en' ? savedLocale : 'hu'
    const restoredStep = Number.isInteger(savedStep) && savedStep >= 0 && savedStep < total ? savedStep : 0
    engine.restore(JSON.stringify({ locationIndex: restoredStep, locale: restoredLocale, completed: restoredStep === total - 1, milestones: [] }))
    setState({ ...engine.state })
  }, [engine, total])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(state.locationIndex))
  }, [state.locationIndex])

  useEffect(() => {
    window.localStorage.setItem(LOCALE_KEY, state.locale)
    document.documentElement.lang = locale
  }, [state.locale, locale])

  const progress = useMemo(() => Math.round(((step + 1) / total) * 100), [step, total])

  function advance() {
    engine.next()
    setState({ ...engine.state })
  }

  function goBack() {
    engine.back()
    setState({ ...engine.state })
  }

  function changeLocale(nextLocale: Locale) {
    engine.setLocale(nextLocale)
    setState({ ...engine.state })
  }

  function share() {
    const data = { title: copy(story.title, locale), text: copy(story.intro, locale), url: window.location.href }
    engine.invokeCTA('share')
    if (navigator.share) {
      navigator.share(data).catch(() => undefined)
      return
    }
    navigator.clipboard?.writeText(`${data.title}\n${data.text}\n${data.url}`).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    })
  }

  return (
    <main className={`site-shell accent-${current.accent}`}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <div className="brand-mark" aria-label="Smallies">smallies<span>•</span></div>
        <div className="top-actions">
          <div className="progress-copy">{progress}%</div>
          <div className="locale-switch" aria-label="Language switcher">
            <button className={locale === 'hu' ? 'active' : ''} onClick={() => changeLocale('hu')}>HU</button>
            <span>/</span>
            <button className={locale === 'en' ? 'active' : ''} onClick={() => changeLocale('en')}>EN</button>
          </div>
        </div>
      </header>

      <div className="progress-track" aria-label={`${progress}%`}>
        <span style={{ width: `${progress}%` }} />
      </div>

      <section className="story-layout" aria-live="polite">
        <div className="story-copy">
          <div className="eyebrow">{copy(current.eyebrow, locale)}</div>
          <h1>{copy(current.title, locale)}</h1>
          <p className="body-copy">{copy(current.body, locale)}</p>

          {step === 0 && <p className="micro-copy">{copy(story.intro, locale)}</p>}

          <div className="story-actions">
            {step < total - 1 ? (
              <button className="primary-button" onClick={advance}>
                {locale === 'hu' ? 'Tovább' : 'Continue'}
                <span aria-hidden="true">↗</span>
              </button>
            ) : (
              <button className="primary-button" onClick={share}>
                {copy(story.cta.label, locale)}
                <span aria-hidden="true">↗</span>
              </button>
            )}
            {step > 0 && <button className="back-button" onClick={goBack}>{locale === 'hu' ? 'Vissza' : 'Back'}</button>}
          </div>

          {step === total - 1 && (
            <div className="final-actions">
              <button className="text-button" onClick={share}>{copied ? copy(story.cta.copied, locale) : copy(story.cta.share, locale)}</button>
              <button className="text-button" onClick={() => { engine.invokeCTA('restart'); setState({ ...engine.state }) }}>{copy(story.cta.restart, locale)}</button>
            </div>
          )}
        </div>

        <StoryVisual step={current} index={step} total={total} locale={locale} />
      </section>

      <footer className="story-footer">
        <span>{String(step + 1).padStart(2, '0')}</span>
        <span className="footer-line" />
        <span>{String(total).padStart(2, '0')}</span>
        <span className="footer-note">{locale === 'hu' ? 'együtt építjük' : 'built together'}</span>
      </footer>
    </main>
  )
}

function StoryVisual({ step, index, total, locale }: { step: StoryStep; index: number; total: number; locale: Locale }) {
  return (
    <div className={`visual-card visual-${step.visual}`}>
      <div className="visual-orbit orbit-a" />
      <div className="visual-orbit orbit-b" />
      <div className="visual-center">
        <div className="visual-kicker">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</div>
        <div className="visual-symbol" aria-hidden="true">
          {step.visual === 'person' && '✦'}
          {step.visual === 'connection' && '◌'}
          {step.visual === 'community' && '✺'}
          {step.visual === 'building' && '⌂'}
          {step.visual === 'impact' && '↗'}
          {step.visual === 'growth' && '⌁'}
          {step.visual === 'reflection' && '◒'}
          {step.visual === 'final' && '✧'}
        </div>
        <div className="visual-label">{locale === 'hu' ? 'együtt' : 'together'}</div>
      </div>
      <div className="visual-pills" aria-hidden="true">
        <span>{step.visual === 'person' ? 'idea' : 'people'}</span>
        <span>{step.visual === 'final' ? 'future' : 'impact'}</span>
      </div>
    </div>
  )
}
