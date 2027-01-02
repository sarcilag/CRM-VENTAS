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
import { getSourceBadgeClass } from '../../utils/channelStyles'

function ProspectDetails({ prospect }) {
  const { addNote } = useCRM()
  const { addToast } = useToastContext()
  const { copyToClipboard } = useCopyToClipboard(addToast)

  const handleAddNote = (text) => {
    addNote('prospect', prospect.id, text)
    addToast('Nota agregada al historial del prospecto.', 'success')
  }

  return (
    <div className="bg-white dark:bg-night-panel rounded-2xl border border-slate-200 dark:border-night-border shadow-card overflow-hidden transition-colors">
      {/* Encabezado */}
      <div className="p-5 border-b border-slate-200/80 dark:border-night-border bg-slate-50/70 dark:bg-night-subtle/40">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <Avatar
              firstName={prospect.firstName}
              lastName={prospect.lastName}
              size="sm"
              color="emerald"
            />
            <div className="min-w-0">
              <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate">
                {prospect.firstName} {prospect.lastName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {prospect.role || 'Contacto principal'} · {prospect.company || 'Sin empresa'}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Aprobado
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-mono font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-night-panel border border-slate-200 dark:border-night-borderStrong text-slate-900 dark:text-slate-100 tabular-nums shadow-card">
            <DollarSign className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            {formatCurrency(prospect.dealValue)} USD
          </span>
          <span
            className={`font-medium px-2.5 py-1 rounded-full border ${getSourceBadgeClass(
              prospect.source
            )}`}
          >
            {prospect.source || 'Inbound'}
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

        {/* Score Ring + desglose de 4 factores */}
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
