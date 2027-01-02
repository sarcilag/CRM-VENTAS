import {
  Mail,
  Phone,
  Calendar,
  CreditCard,
  CheckCircle2,
  DollarSign,
} from 'lucide-react'
import Avatar from '../common/Avatar'
import InfoField from '../common/InfoField'
import ScoreBreakdownCard from '../shared/ScoreBreakdownCard'
import ActivityTimeline from '../shared/ActivityTimeline'
import useCopyToClipboard from '../../hooks/useCopyToClipboard'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'
import { formatCurrency } from '../../utils/formatters'

function ProspectDetails({ prospect }) {
  const { addNote } = useCRM()
  const { addToast } = useToastContext()
  const { copyToClipboard } = useCopyToClipboard(addToast)

  const handleAddNote = (text) => {
    addNote('prospect', prospect.id, text)
    addToast('Nota agregada al historial del prospecto.', 'success')
  }

  return (
    <div className="bg-paper-card dark:bg-obsidian-card rounded-md border border-paper-border dark:border-obsidian-border overflow-hidden transition-colors">
      {/* Encabezado */}
      <div className="p-5 border-b border-paper-border dark:border-obsidian-border bg-paper-surface/50 dark:bg-obsidian-surface/50">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <Avatar
              firstName={prospect.firstName}
              lastName={prospect.lastName}
              size="sm"
              color="emerald"
            />
            <div className="min-w-0">
              <h3 className="font-serif text-2xl leading-tight text-ink dark:text-ink-light truncate">
                {prospect.firstName} {prospect.lastName}
              </h3>
              <p className="text-xs text-ink-muted dark:text-ink-lightMuted truncate mt-0.5">
                {prospect.role || 'Contacto principal'} · {prospect.company || 'Sin empresa'}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded text-xs font-medium bg-signal-emerald/10 text-signal-emerald dark:bg-signal-emeraldDark/15 dark:text-signal-emeraldDark">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Calificado
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-mono font-semibold px-2.5 py-1 rounded bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border text-ink dark:text-ink-light tabular-nums">
            <DollarSign className="w-3.5 h-3.5 text-signal-emerald dark:text-signal-emeraldDark" />
            {formatCurrency(prospect.dealValue)} USD
          </span>
          <span className="font-mono px-2.5 py-1 rounded bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border text-ink-muted dark:text-ink-lightMuted">
            Canal: {prospect.source || 'Inbound'}
          </span>
        </div>
      </div>

      {/* Cuerpo */}
      <div className="p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
          <InfoField
            icon={Mail}
            label="Email"
            value={prospect.email}
            size="sm"
            onCopy={copyToClipboard}
          />
          <InfoField
            icon={Phone}
            label="Teléfono"
            value={prospect.phone}
            size="sm"
            mono
            onCopy={copyToClipboard}
          />
          <InfoField
            icon={CreditCard}
            label="ID nacional"
            value={prospect.nationalId}
            size="sm"
            mono
            onCopy={copyToClipboard}
          />
          <InfoField
            icon={Calendar}
            label="Convertido"
            value={prospect.convertedAt || prospect.createdAt}
            size="sm"
            mono
          />
        </div>

        {/* Score Ring + desglose transparente de 4 factores */}
        <ScoreBreakdownCard
          score={prospect.score}
          breakdown={prospect.scoreBreakdown}
          validationMetrics={prospect.validationMetrics}
        />

        {/* Historial y notas */}
        <ActivityTimeline notes={prospect.notes} onAddNote={handleAddNote} />
      </div>
    </div>
  )
}

export default ProspectDetails
