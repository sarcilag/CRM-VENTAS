import { useMemo, useState } from 'react'
import { Mail, Building2, Clock, User, Copy, RotateCw, ArrowUpDown, ShieldCheck } from 'lucide-react'
import ValidationStatus from '../shared/ValidationStatus'
import SearchBar from '../shared/SearchBar'
import Avatar from '../common/Avatar'
import useSearch from '../../hooks/useSearch'
import useCopyToClipboard from '../../hooks/useCopyToClipboard'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'
import { LEAD_SOURCES } from '../../data/mockData'
import { formatCurrency } from '../../utils/formatters'
import { getSourceBadgeClass } from '../../utils/channelStyles'

const SOURCE_OPTIONS = ['Todos', ...LEAD_SOURCES]

function LeadList() {
  const {
    leads,
    selectedLead,
    setSelectedLead,
    validatingLeads,
    validationStatuses,
    validateLead,
  } = useCRM()
  const { addToast } = useToastContext()
  const { searchQuery, setSearchQuery, filteredItems: searchedLeads } = useSearch(leads)
  const { copyToClipboard } = useCopyToClipboard(addToast)

  const [sourceFilter, setSourceFilter] = useState('Todos')
  const [sortBy, setSortBy] = useState('recent')

  const visibleLeads = useMemo(() => {
    const bySource =
      sourceFilter === 'Todos'
        ? searchedLeads
        : searchedLeads.filter((l) => (l.source || 'Inbound') === sourceFilter)

    return [...bySource].sort((a, b) => {
      if (sortBy === 'value') {
        return (Number(b.dealValue) || 0) - (Number(a.dealValue) || 0)
      }
      if (sortBy === 'name') {
        return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`, 'es')
      }
      const dateA = a.createdAtIso ? new Date(a.createdAtIso).getTime() : a.id
      const dateB = b.createdAtIso ? new Date(b.createdAtIso).getTime() : b.id
      return dateB - dateA
    })
  }, [searchedLeads, sourceFilter, sortBy])

  const handleValidate = (lead) => {
    validateLead(lead, addToast)
  }

  return (
    <section className="bg-white dark:bg-night-panel rounded-2xl border border-slate-200 dark:border-night-border shadow-card overflow-hidden transition-colors">
      {/* Barra de búsqueda y filtros */}
      <div className="p-4 sm:p-5 border-b border-slate-200/80 dark:border-night-border bg-slate-50/60 dark:bg-night-subtle/40 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Buscar por nombre, empresa, email o ID..."
          />
          <div className="relative shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Ordenar leads"
              className="w-full sm:w-auto pl-8 pr-7 py-2 text-xs font-medium bg-white dark:bg-night-canvas border border-slate-200 dark:border-night-borderStrong rounded-xl text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-cobalt-500/25 focus:border-cobalt-600 dark:focus:border-cobalt-400 transition-colors"
            >
              <option value="recent">Más recientes</option>
              <option value="value">Mayor valor</option>
              <option value="name">Nombre A-Z</option>
            </select>
          </div>
        </div>

        {/* Filtros por canal */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar por origen">
            {SOURCE_OPTIONS.map((source) => {
              const active = sourceFilter === source
              return (
                <button
                  key={source}
                  type="button"
                  onClick={() => setSourceFilter(source)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? 'bg-cobalt-600 text-white dark:bg-cobalt-500 shadow-sm shadow-cobalt-600/20'
                      : 'bg-white dark:bg-night-panel text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-night-borderStrong hover:border-slate-300 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {source}
                </button>
              )
            })}
          </div>
          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
            {visibleLeads.length} de {leads.length}
          </span>
        </div>
      </div>

      {/* Lista */}
      {visibleLeads.length === 0 ? (
        <div className="text-center py-14 px-6">
          <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-night-subtle flex items-center justify-center mx-auto mb-3">
            <User className="w-5 h-5 text-slate-400 dark:text-slate-500" />
          </div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {searchQuery || sourceFilter !== 'Todos'
              ? 'No hay leads con esos filtros'
              : 'Todos los leads fueron calificados'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {searchQuery || sourceFilter !== 'Todos'
              ? 'Ajusta la búsqueda o cambia el canal seleccionado.'
              : 'Agrega un nuevo lead o restaura los datos de demostración.'}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-night-border">
          {visibleLeads.map((lead) => {
            const isSelected = selectedLead?.id === lead.id
            const isValidating = Boolean(validatingLeads[lead.id])
            const isRejected = lead.status === 'rejected'
            const statusObj = validationStatuses[lead.id]

            return (
              <div
                key={lead.id}
                onClick={() => setSelectedLead(lead)}
                className={`p-4 sm:px-5 cursor-pointer transition-colors border-l-[3px] ${
                  isSelected
                    ? 'bg-cobalt-50/70 dark:bg-cobalt-500/10 border-l-cobalt-600 dark:border-l-cobalt-400'
                    : 'border-l-transparent hover:bg-slate-50/80 dark:hover:bg-night-subtle/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <Avatar
                      firstName={lead.firstName}
                      lastName={lead.lastName}
                      size="xs"
                      color={isSelected ? 'cobalt' : 'slate'}
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50 truncate">
                          {lead.firstName} {lead.lastName}
                        </h3>
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${getSourceBadgeClass(
                            lead.source
                          )}`}
                        >
                          {lead.source || 'Inbound'}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                            isRejected
                              ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60'
                              : 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60'
                          }`}
                        >
                          {isRejected ? 'Rechazado' : 'Pendiente'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-300 mt-1">
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <Building2 className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                          <span className="truncate">
                            {lead.company || 'Sin empresa'}
                            {lead.role ? ` · ${lead.role}` : ''}
                          </span>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                        <span className="inline-flex items-center gap-1 min-w-0">
                          <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate max-w-[200px] sm:max-w-[230px]">
                            {lead.email}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => copyToClipboard(lead.email, 'Email', e)}
                            className="p-0.5 rounded hover:bg-slate-200/70 dark:hover:bg-night-subtle text-slate-400 hover:text-cobalt-600 dark:hover:text-cobalt-400 transition-colors"
                            title="Copiar email"
                            aria-label={`Copiar email de ${lead.firstName}`}
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </span>
                        <span className="font-mono text-[11px]">{lead.nationalId}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {lead.createdAt}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Valor y acción */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0 pl-12 sm:pl-0">
                    <span className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-50 tabular-nums">
                      {formatCurrency(lead.dealValue)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleValidate(lead)
                      }}
                      disabled={isValidating}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                        isRejected
                          ? 'bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C] hover:bg-rose-100 dark:bg-rose-950/50 dark:border-rose-800/70 dark:text-rose-300 dark:hover:bg-rose-950'
                          : 'bg-cobalt-600 hover:bg-cobalt-700 dark:bg-cobalt-500 dark:hover:bg-cobalt-600 text-white shadow-sm shadow-cobalt-600/15'
                      }`}
                    >
                      {isRejected ? (
                        <RotateCw className={`w-3.5 h-3.5 ${isValidating ? 'animate-spin' : ''}`} />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isValidating ? 'Validando...' : isRejected ? 'Reintentar' : 'Validar'}
                      </span>
                    </button>
                  </div>
                </div>

                {statusObj && <ValidationStatus status={statusObj} compact />}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default LeadList
