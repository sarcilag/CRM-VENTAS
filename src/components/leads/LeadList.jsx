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
    <section className="bg-paper-card dark:bg-obsidian-card rounded-md border border-paper-border dark:border-obsidian-border overflow-hidden transition-colors">
      {/* Barra de herramientas */}
      <div className="p-4 sm:p-5 border-b border-paper-border dark:border-obsidian-border bg-paper-surface/50 dark:bg-obsidian-surface/50 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Buscar por nombre, empresa, email o ID..."
          />
          <div className="relative shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-ink-muted dark:text-ink-lightMuted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Ordenar leads"
              className="w-full sm:w-auto pl-8 pr-7 py-2 text-xs font-medium bg-paper-card dark:bg-obsidian border border-paper-border dark:border-obsidian-border rounded-md text-ink dark:text-ink-light focus:outline-none focus:ring-2 focus:ring-vermilion/25 focus:border-vermilion dark:focus:border-vermilion-dark transition-colors"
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
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                    active
                      ? 'bg-ink text-paper dark:bg-ink-light dark:text-obsidian'
                      : 'bg-paper-card dark:bg-obsidian-card text-ink-muted dark:text-ink-lightMuted border border-paper-border dark:border-obsidian-border hover:text-ink dark:hover:text-ink-light'
                  }`}
                >
                  {source}
                </button>
              )
            })}
          </div>
          <span className="font-mono text-[11px] text-ink-muted dark:text-ink-lightMuted tabular-nums">
            {visibleLeads.length} de {leads.length}
          </span>
        </div>
      </div>

      {/* Lista */}
      {visibleLeads.length === 0 ? (
        <div className="text-center py-14 px-6">
          <User className="w-10 h-10 mx-auto mb-3 text-ink-muted/40 dark:text-ink-lightMuted/40" />
          <p className="text-sm font-medium text-ink dark:text-ink-light">
            {searchQuery || sourceFilter !== 'Todos'
              ? 'No hay leads con esos filtros'
              : 'Todos los leads fueron calificados'}
          </p>
          <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-1">
            {searchQuery || sourceFilter !== 'Todos'
              ? 'Ajusta la búsqueda o cambia el canal seleccionado.'
              : 'Agrega un nuevo lead o restaura los datos de demostración.'}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-paper-border dark:divide-obsidian-border">
          {visibleLeads.map((lead) => {
            const isSelected = selectedLead?.id === lead.id
            const isValidating = Boolean(validatingLeads[lead.id])
            const isRejected = lead.status === 'rejected'
            const statusObj = validationStatuses[lead.id]

            return (
              <div
                key={lead.id}
                onClick={() => setSelectedLead(lead)}
                className={`p-4 cursor-pointer transition-colors border-l-2 ${
                  isSelected
                    ? 'bg-paper-surface/75 dark:bg-obsidian-surface/85 border-l-vermilion dark:border-l-vermilion-dark'
                    : 'border-l-transparent hover:bg-paper-surface/40 dark:hover:bg-obsidian-surface/45'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <Avatar
                      firstName={lead.firstName}
                      lastName={lead.lastName}
                      size="xs"
                      color={isSelected ? 'vermilion' : 'ink'}
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-ink dark:text-ink-light truncate">
                          {lead.firstName} {lead.lastName}
                        </h3>
                        <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-paper-surface dark:bg-obsidian-surface border border-paper-border dark:border-obsidian-border text-ink-muted dark:text-ink-lightMuted">
                          {lead.source || 'Inbound'}
                        </span>
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                            isRejected
                              ? 'bg-signal-rose/10 text-signal-rose dark:bg-signal-roseDark/15 dark:text-signal-roseDark'
                              : 'bg-signal-amber/10 text-signal-amber dark:bg-signal-amberDark/15 dark:text-signal-amberDark'
                          }`}
                        >
                          {isRejected ? 'Rechazado' : 'Pendiente'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted dark:text-ink-lightMuted mt-1">
                        <span className="inline-flex items-center gap-1 truncate">
                          <Building2 className="w-3 h-3 shrink-0" />
                          <span className="truncate">
                            {lead.company || 'Sin empresa'}
                            {lead.role ? ` · ${lead.role}` : ''}
                          </span>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted dark:text-ink-lightMuted mt-1.5">
                        <span className="inline-flex items-center gap-1 min-w-0">
                          <Mail className="w-3 h-3 shrink-0" />
                          <span className="truncate max-w-[200px] sm:max-w-[230px]">
                            {lead.email}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => copyToClipboard(lead.email, 'Email', e)}
                            className="p-0.5 rounded hover:bg-paper-border/70 dark:hover:bg-obsidian-border text-ink-muted hover:text-ink dark:text-ink-lightMuted dark:hover:text-ink-light transition-colors"
                            title="Copiar email"
                            aria-label={`Copiar email de ${lead.firstName}`}
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </span>
                        <span className="font-mono text-[11px]">{lead.nationalId}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                          <Clock className="w-3 h-3" />
                          {lead.createdAt}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Valor y acción */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0 pl-12 sm:pl-0">
                    <span className="font-mono text-sm font-semibold text-ink dark:text-ink-light tabular-nums">
                      {formatCurrency(lead.dealValue)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleValidate(lead)
                      }}
                      disabled={isValidating}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                        isRejected
                          ? 'border border-signal-rose/40 text-signal-rose hover:bg-signal-rose/10 dark:border-signal-roseDark/40 dark:text-signal-roseDark dark:hover:bg-signal-roseDark/15'
                          : 'bg-vermilion hover:bg-vermilion-hover dark:bg-vermilion-dark dark:hover:bg-vermilion-darkHover text-white dark:text-obsidian'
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
