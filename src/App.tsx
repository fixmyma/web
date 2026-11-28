import { useEffect, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { categories, createReportText, validateReport } from './report'
import type { ReportDraft, ReportErrors } from './report'
import { copyReport } from './clipboard'
import { resolveReportingRoute } from './routing'
import { BrandMark, Icon } from './components/Icon'
import { LiveReportPreview } from './components/LiveReportPreview'
import './App.css'
import './motion.css'

function App() {
  const [draft, setDraft] = useState<ReportDraft>({ category: '', location: '', description: '' })
  const [errors, setErrors] = useState<ReportErrors>({})
  const [preview, setPreview] = useState(false)
  const [hasOpenedPreview, setHasOpenedPreview] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copying' | 'copied' | 'manual'>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLPreElement>(null)
  const previousPreview = useRef(preview)
  const route = resolveReportingRoute(draft)
  const reportText = createReportText(draft)

  useEffect(() => {
    if (previousPreview.current !== preview) {
      headingRef.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
      previousPreview.current = preview
    }
  }, [preview])

  function update<K extends keyof ReportDraft>(field: K, value: ReportDraft[K]) {
    const next = { ...draft, [field]: value }
    setDraft(next)
    if (errors[field]) setErrors({ ...errors, [field]: validateReport(next)[field] })
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateReport(draft)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const field = Object.keys(nextErrors)[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`)?.focus()
      return
    }
    setCopyState('idle')
    setHasOpenedPreview(true)
    setPreview(true)
  }

  async function copy() {
    setCopyState('copying')
    const copied = await copyReport(reportText, navigator.clipboard)
    setCopyState(copied ? 'copied' : 'manual')
    if (!copied) {
      textRef.current?.focus()
      if (textRef.current) window.getSelection()?.selectAllChildren(textRef.current)
    }
  }

  return (
    <div id="start" className="min-h-screen">
      <a className="skip-link" href="#main">Zum Inhalt</a>
      <header className="site-header bg-white">
        <div className="page-width header-inner">
          <a className="brand" href="#start" aria-label="FixMyMA – zum Seitenanfang">
            <BrandMark /><span className="wordmark">FixMyMA<span className="brand-dot">.</span></span>
          </a>
          <nav className="site-nav" aria-label="Hauptnavigation">
            <a className="nav-current" href="#meldung">Meldung erstellen <Icon name="arrow" /></a>
            <a href="#ablauf" onClick={() => setGuideOpen(true)}>So geht’s <Icon name="arrow" /></a>
            <a href="#ueber">Über uns <Icon name="arrow" /></a>
          </nav>
          <span className="city flex items-center gap-2 text-sm text-muted"><Icon name="pin" /> Mannheim</span>
        </div>
      </header>

      <main id="main" className="page-width main-content">
        <div id="meldung" className="page-heading">
          <div>
            <h1 ref={headingRef} tabIndex={-1}>{preview ? 'Meldung prüfen.' : 'Schaden melden.'}</h1>
            <p className="intro">{preview
              ? 'Alles richtig? Kopiere deinen Text und gib ihn an die Meldestelle weiter.'
              : 'Etwas kaputt in Mannheim? Mach den ersten Schritt.'}</p>
          </div>
          <p className="heading-note">Dein Hinweis.<br />Für dein Mannheim.</p>
        </div>

        <div className="workspace">
          <section className="report-panel" aria-label={preview ? 'Vorschau deiner Meldung' : 'Schaden beschreiben'}>
            <ol className="progress" aria-label="Fortschritt deiner Meldung">
              <li className={!preview ? 'current-step' : 'completed-step'} aria-current={!preview ? 'step' : undefined}>
                <span className="step-number">{preview ? <Icon name="check" /> : '1'}</span>
                <span>Schaden beschreiben</span>
              </li>
              <li className="step-divider" aria-hidden="true"><Icon name="arrow" /></li>
              <li className={preview ? 'current-step' : ''} aria-current={preview ? 'step' : undefined}>
                <span className="step-number">2</span><span>Prüfen & kopieren</span>
              </li>
            </ol>

            {preview ? (
              <div className="panel-content preview view-enter">
                <div className="field">
                  <div className="section-heading"><h2 id="report-title">Dein Meldetext</h2><Icon name="copy" /></div>
                  <p className="hint" id="report-hint">Prüfe Ort und Beschreibung, bevor du die Meldung weitergibst.</p>
                  <pre ref={textRef} id="report-text" className="report-text" tabIndex={0} role="region"
                    aria-labelledby="report-title" aria-describedby="report-hint">{reportText}</pre>
                </div>
                <div className="copy-actions">
                  <button className="primary" type="button" onClick={copy} disabled={copyState === 'copying'}>
                    {copyState === 'copying' ? 'Wird kopiert …' : copyState === 'copied' ? 'Meldetext erneut kopieren' : 'Meldetext kopieren'}
                    <Icon name={copyState === 'copied' ? 'check' : 'copy'} className={copyState === 'copied' ? 'copy-confirmation' : ''} />
                  </button>
                  <p className={`copy-status ${copyState === 'copied' ? 'copy-success' : ''}`} role="status" aria-live="polite">
                    {copyState === 'copied' && 'Meldetext kopiert. Du kannst ihn jetzt selbst weitergeben. Es wurde nichts versendet.'}
                    {copyState === 'manual' && 'Automatisches Kopieren ist nicht möglich. Bitte markiere und kopiere den Meldetext manuell.'}
                  </p>
                </div>
                <section className="route" aria-labelledby="route-title">
                  <div className="section-heading">
                    <h2 id="route-title">{route.kind === 'official-contact' ? 'Dein Meldeweg: rnv' : 'Meldeweg noch unklar'}</h2>
                    <Icon name={route.kind === 'official-contact' ? 'external' : 'info'} />
                  </div>
                  <p>{route.explanation}</p>
                  {route.kind === 'official-contact' && (
                    <>
                      <p>Füge deinen Text im rnv-Kontaktformular ein. Dort wählst du dein Anliegen und sendest die Meldung selbst ab.</p>
                      <a className="secondary" href={route.contact.url} target="_blank" rel="noreferrer">
                        rnv-Kontaktformular öffnen <Icon name="external" /><span className="sr-only"> (neuer Tab)</span>
                      </a>
                      <details className="source-details">
                        <summary>Quelle zum Meldeweg</summary>
                        <p>{route.contact.scope}</p>
                        <p className="hint">
                          <a href={route.contact.url} target="_blank" rel="noreferrer">{route.contact.sourceTitle} (neuer Tab)</a>
                          <br />Geprüft am {new Date(`${route.contact.verifiedOn}T12:00:00Z`).toLocaleDateString('de-DE')}
                        </p>
                      </details>
                    </>
                  )}
                </section>
                <button className="text-button" type="button" onClick={() => setPreview(false)}><Icon name="back" /> Angaben bearbeiten</button>
              </div>
            ) : (
              <form className={`panel-content ${hasOpenedPreview ? 'view-enter' : ''}`} ref={formRef} onSubmit={submit} noValidate>
                <div className="form-heading"><h2>Was ist dir aufgefallen?</h2><p className="hint">Alle drei Angaben helfen, deinen Schaden einzuordnen.</p></div>
                {Object.values(errors).some(Boolean) && (
                  <p className="error error-summary" role="alert"><Icon name="info" /> Bitte ergänze die markierten Angaben.</p>
                )}
                <fieldset aria-describedby={errors.category ? 'category-error' : undefined}>
                  <legend>Kategorie</legend>
                  <div className="categories">
                    {categories.map((category) => (
                      <label className="category" key={category.id}>
                        <Icon name={category.id} className="category-icon" />
                        <input type="radio" name="category" value={category.id}
                          checked={draft.category === category.id}
                          aria-invalid={Boolean(errors.category)} required
                          aria-describedby={errors.category ? 'category-error' : undefined}
                          onChange={() => update('category', category.id)} />
                        <span>{category.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.category && <p className="error" id="category-error">{errors.category}</p>}
                </fieldset>

                <div className="field">
                  <label htmlFor="location">Ort</label>
                  <p className="hint" id="location-hint">Haltestelle oder Straße mit Hausnummer in Mannheim</p>
                  <div className="location-input">
                    <Icon name="pin" />
                    <input id="location" name="location" type="text" required maxLength={160}
                      autoComplete="off" placeholder="Zum Beispiel: Waldhof Nord"
                      value={draft.location} onChange={(event) => update('location', event.target.value)}
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={`location-hint${errors.location ? ' location-error' : ''}`} />
                  </div>
                  {errors.location && <p className="error" id="location-error">{errors.location}</p>}
                </div>

                <div className="field">
                  <label htmlFor="description">Beschreibung</label>
                  <p className="hint" id="description-hint">Was ist kaputt? Wo genau ist der Schaden?</p>
                  <textarea id="description" name="description" required rows={4} maxLength={2000}
                    placeholder="Zum Beispiel: Glasscheibe am Wartehäuschen zerbrochen."
                    value={draft.description} onChange={(event) => update('description', event.target.value)}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={`description-hint description-count${errors.description ? ' description-error' : ''}`} />
                  <p className="hint character-count" id="description-count">{draft.description.length.toLocaleString('de-DE')} / 2.000 Zeichen</p>
                  {errors.description && <p className="error" id="description-error">{errors.description}</p>}
                </div>

                <div className="actions">
                  <button className="primary" type="submit">Meldung vorbereiten <Icon name="arrow" /></button>
                  <p className="hint action-hint"><Icon name="shield" /> Du prüfst alles vor der Weitergabe.</p>
                </div>
              </form>
            )}
          </section>

          <aside className="report-sidebar" aria-label="Vorschau und Hilfe">
            {!preview ? <LiveReportPreview draft={draft} /> : (
              <section className="next-step" aria-labelledby="next-step-title">
                <h2 id="next-step-title">Jetzt bist du dran.</h2>
                <p>Kopiere deinen Meldetext und gib ihn an die passende Meldestelle weiter. Du entscheidest, wann du ihn absendest.</p>
                <a href="#report-title">Zum Meldetext <Icon name="arrow" /></a>
              </section>
            )}
            <details id="ablauf" className="guide" open={guideOpen} onToggle={(event) => setGuideOpen(event.currentTarget.open)}>
              <summary>So funktioniert’s <Icon name="arrow" /></summary>
              <ol className="guide-steps">
                <li><span className="guide-number">1</span><div><h3>Schaden beschreiben</h3><p>Wähle eine Kategorie und ergänze Ort und Beschreibung.</p></div></li>
                <li><span className="guide-number">2</span><div><h3>Text prüfen & kopieren</h3><p>Du erhältst einen Meldetext und, falls bekannt, den offiziellen Meldeweg.</p></div></li>
                <li><span className="guide-number">3</span><div><h3>Selbst weitergeben</h3><p>Füge den Text bei der passenden Meldestelle ein und sende ihn dort ab.</p></div></li>
              </ol>
            </details>
            <div className="privacy-note"><Icon name="shield" /><div><h3>Deine Angaben bleiben hier.</h3><p>Kein automatischer Versand. Beim Neuladen werden deine Eingaben verworfen.</p></div></div>
          </aside>
        </div>
      </main>

      <footer id="ueber" className="site-footer bg-ink text-white">
        <div className="page-width">
          <div className="footer-main">
            <div className="footer-about">
              <a className="footer-wordmark" href="#start">FixMyMA.</a>
              <p>Ein Schaden weniger beginnt mit einem Hinweis.{' '}<br />Wir helfen dir, deinen für Mannheim vorzubereiten.</p>
            </div>
            <nav className="footer-nav" aria-label="Weitere Informationen">
              <a href="#meldung">Meldung erstellen <Icon name="arrow" /></a>
              <a href="#ablauf" onClick={() => setGuideOpen(true)}>So funktioniert’s <Icon name="arrow" /></a>
              <a href="https://github.com/fixmyma/web" target="_blank" rel="noreferrer">Auf GitHub ansehen <Icon name="external" /><span className="sr-only"> (neuer Tab)</span></a>
            </nav>
          </div>
          <div className="footer-bottom">
            <p>Eine unabhängige Initiative für Mannheim.</p>
            <a href="#start">Nach oben <Icon name="up" /></a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
