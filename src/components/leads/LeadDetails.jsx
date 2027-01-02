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
import { getSourceBadgeClass } from '../../utils/channelStyles'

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
    <div className="bg-white dark:bg-night-panel rounded-2xl border border-slate-200 dark:border-night-border shadow-card overflow-hidden transition-colors">
      {/* Encabezado de ficha */}
      <div className="p-5 border-b border-slate-200/80 dark:border-night-border bg-slate-50/70 dark:bg-night-subtle/40">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <Avatar
              firstName={lead.firstName}
              lastName={lead.lastName}
              size="sm"
              color="cobalt"
            />
            <div className="min-w-0">
              <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate">
                {lead.firstName} {lead.lastName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {lead.role || 'Contacto principal'} · {lead.company || 'Sin empresa'}
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold border ${
              isRejected
                ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60'
                : 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60'
            }`}
          >
            {isRejected ? 'Rechazado' : 'Pendiente'}
          </span>
        </div>

        {/* Cinta de valor y origen */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-mono font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-night-panel border border-slate-200 dark:border-night-borderStrong text-slate-900 dark:text-slate-100 tabular-nums shadow-card">
            <DollarSign className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400" />
            {formatCurrency(lead.dealValue)} USD
          </span>
          <span
            className={`font-medium px-2.5 py-1 rounded-full border ${getSourceBadgeClass(
              lead.source
            )}`}
          >
            {lead.source || 'Inbound'}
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
        <div className="rounded-2xl border border-slate-200 dark:border-night-borderStrong bg-slate-50/70 dark:bg-night-subtle/50 p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Motor de calificación (3 etapas)
            </h4>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-white dark:bg-night-panel border border-slate-200 dark:border-night-borderStrong text-slate-500 dark:text-slate-400">
              {validationMode === 'deterministic' ? 'Determinista' : 'Aleatorio'}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3.5 leading-relaxed">
            Ejecuta Registro Nacional y Antecedentes en paralelo. Si ambos aprueban, calcula el score de 4 factores para promover la cuenta a prospecto.
          </p>

          {currentStatus && (
            <div className="mb-3.5">
              <ValidationStatus status={currentStatus} />
            </div>
          )}

          <button
            type="button"
            onClick={handleValidate}
            disabled={isValidating}
            className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
              isRejected
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm shadow-rose-600/20'
                : 'bg-cobalt-600 hover:bg-cobalt-700 dark:bg-cobalt-500 dark:hover:bg-cobalt-600 text-white shadow-sm shadow-cobalt-600/20'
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
