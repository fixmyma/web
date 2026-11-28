import { categories, validateReport } from '../report'
import type { ReportDraft } from '../report'
import { Icon } from './Icon'
import './LiveReportPreview.css'

export function LiveReportPreview({ draft }: { draft: ReportDraft }) {
  const category = categories.find((entry) => entry.id === draft.category)
  const completedFields = 3 - Object.keys(validateReport(draft)).length
  const complete = completedFields === 3

  return (
    <section className="live-preview" aria-labelledby="live-preview-title">
      <div className="live-preview-heading">
        <h2 id="live-preview-title">Deine Meldung</h2><Icon name="eye" />
      </div>
      <p className="hint">Entsteht direkt aus deinen Angaben.</p>
      <div className="live-document">
        <p className="live-document-title">Schadensmeldung<span>Mannheim</span></p>
        <dl className="live-fields">
          <div><dt>Kategorie</dt><dd className={!category ? 'draft-placeholder' : ''}>{category?.label ?? 'Noch keine Kategorie'}</dd></div>
          <div><dt>Ort</dt><dd className={!draft.location.trim() ? 'draft-placeholder' : ''}>{draft.location.trim() || 'Ort in Mannheim ergänzen'}</dd></div>
          <div><dt>Beschreibung</dt><dd className={`live-description ${!draft.description.trim() ? 'draft-placeholder' : ''}`}>{draft.description.trim() || 'Was ist dir aufgefallen?'}</dd></div>
        </dl>
      </div>
      <p className={`draft-status ${complete ? 'draft-complete' : ''}`} role="status" aria-live="polite">
        <Icon name={complete ? 'check' : 'info'} />
        {complete ? 'Bereit zum Prüfen' : `${completedFields} von 3 Angaben vollständig`}
      </p>
      <p className="hint live-preview-note">Im nächsten Schritt prüfst du den vollständigen Text, bevor du ihn kopierst.</p>
    </section>
  )
}
