import {
  Mail,
  Phone,
  Calendar,
  CreditCard,
  Building2,
  ShieldCheck,
  RotateCw,
  DollarSign,
} from 'lucide-react'
import Avatar from '../common/Avatar'
import InfoField from '../common/InfoField'
import ValidationStatus from '../shared/ValidationStatus'
import ActivityTimeline from '../shared/ActivityTimeline'
import useCopyToClipboard from '../../hooks/useCopyToClipboard'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'
import { formatCurrency } from '../../utils/formatters'

function LeadDetails({ lead }) {
  const {
    validateLead,
    validatingLeads,
    validationStatuses,
    validationMode,
    addNote,
  } = useCRM()
  const { addToast } = useToastContext()
  const { copyToClipboard } = useCopyToClipboard(addToast)

  const isValidating = Boolean(validatingLeads[lead.id])
  const isRejected = lead.status === 'rejected'
  const currentStatus = validationStatuses[lead.id]

  const handleValidate = () => {
    validateLead(lead, addToast)
  }

  const handleAddNote = (text) => {
    addNote('lead', lead.id, text)
    addToast('Nota guardada en el historial del lead.', 'success')
  }

  return (
    <div className="bg-paper-card dark:bg-obsidian-card rounded-md border border-paper-border dark:border-obsidian-border overflow-hidden transition-colors">
      {/* Encabezado de ficha */}
      <div className="p-5 border-b border-paper-border dark:border-obsidian-border bg-paper-surface/50 dark:bg-obsidian-surface/50">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <Avatar
              firstName={lead.firstName}
              lastName={lead.lastName}
              size="sm"
              color="vermilion"
            />
            <div className="min-w-0">
              <h3 className="font-serif text-2xl leading-tight text-ink dark:text-ink-light truncate">
                {lead.firstName} {lead.lastName}
              </h3>
              <p className="text-xs text-ink-muted dark:text-ink-lightMuted truncate mt-0.5">
                {lead.role || 'Contacto principal'} · {lead.company || 'Sin empresa'}
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 px-2.5 py-1 rounded text-xs font-medium ${
              isRejected
                ? 'bg-signal-rose/10 text-signal-rose dark:bg-signal-roseDark/15 dark:text-signal-roseDark'
                : 'bg-signal-amber/10 text-signal-amber dark:bg-signal-amberDark/15 dark:text-signal-amberDark'
            }`}
          >
            {isRejected ? 'Rechazado' : 'Pendiente'}
          </span>
        </div>

        {/* Cinta de valor y origen */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-mono font-semibold px-2.5 py-1 rounded bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border text-ink dark:text-ink-light tabular-nums">
            <DollarSign className="w-3.5 h-3.5 text-vermilion dark:text-vermilion-dark" />
            {formatCurrency(lead.dealValue)} USD
          </span>
          <span className="font-mono px-2.5 py-1 rounded bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border text-ink-muted dark:text-ink-lightMuted">
            Canal: {lead.source || 'Inbound'}
          </span>
        </div>
      </div>

      {/* Cuerpo */}
      <div className="p-5">
        {/* Datos de contacto con copia en un clic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
          <InfoField
            icon={Mail}
            label="Email"
            value={lead.email}
            size="sm"
            onCopy={copyToClipboard}
          />
          <InfoField
            icon={Phone}
            label="Teléfono"
            value={lead.phone}
            size="sm"
            mono
            onCopy={copyToClipboard}
          />
          <InfoField
            icon={CreditCard}
            label="ID nacional"
            value={lead.nationalId}
            size="sm"
            mono
            onCopy={copyToClipboard}
          />
          <InfoField
            icon={Calendar}
            label="Ingreso al pipeline"
            value={lead.createdAt}
            size="sm"
            mono
          />
          {lead.birthdate && (
            <InfoField
              icon={Calendar}
              label="Nacimiento"
              value={lead.birthdate}
              size="sm"
              mono
            />
          )}
          <InfoField
            icon={Building2}
            label="Organización"
            value={lead.company || 'Cuenta independiente'}
            size="sm"
          />
        </div>

        {/* Motor de validación en 3 etapas */}
        <div className="rounded-md border border-paper-border dark:border-obsidian-border bg-paper-surface/40 dark:bg-obsidian-surface/50 p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink dark:text-ink-light">
              Motor de calificación (3 etapas)
            </h4>
            <span className="font-mono text-[11px] text-ink-muted dark:text-ink-lightMuted">
              {validationMode === 'deterministic' ? 'Determinista' : 'Aleatorio'}
            </span>
          </div>
          <p className="text-xs text-ink-muted dark:text-ink-lightMuted mb-3 leading-relaxed">
            Ejecuta Registro Nacional y Antecedentes en paralelo. Si ambos aprueban, calcula el score de 4 factores para promover a prospecto.
          </p>

          {currentStatus && (
            <div className="mb-3">
              <ValidationStatus status={currentStatus} />
            </div>
          )}

          <button
            type="button"
            onClick={handleValidate}
            disabled={isValidating}
            className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
              isRejected
                ? 'bg-signal-rose hover:bg-signal-rose/90 dark:bg-signal-roseDark dark:text-obsidian text-white'
                : 'bg-vermilion hover:bg-vermilion-hover dark:bg-vermilion-dark dark:hover:bg-vermilion-darkHover text-white dark:text-obsidian'
            }`}
          >
            {isRejected ? (
              <RotateCw className={`w-4 h-4 ${isValidating ? 'animate-spin' : ''}`} />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
            <span>
              {isValidating
                ? 'Ejecutando validaciones en paralelo...'
                : isRejected
                  ? 'Reintentar validación'
                  : 'Validar elegibilidad'}
            </span>
          </button>
        </div>

        {/* Historial y notas */}
        <ActivityTimeline notes={lead.notes} onAddNote={handleAddNote} />
      </div>
    </div>
  )
}

export default LeadDetails
