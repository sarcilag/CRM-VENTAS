import { useMemo, useState } from 'react'
import { Mail, Building2, Clock, Users, Copy, ArrowUpDown } from 'lucide-react'
import SearchBar from '../shared/SearchBar'
import Avatar from '../common/Avatar'
import useSearch from '../../hooks/useSearch'
import useCopyToClipboard from '../../hooks/useCopyToClipboard'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'
import { LEAD_SOURCES } from '../../data/mockData'
import { formatCurrency } from '../../utils/formatters'

const SOURCE_OPTIONS = ['Todos', ...LEAD_SOURCES]

function ProspectList() {
  const { prospects, selectedProspect, setSelectedProspect } = useCRM()
  const { addToast } = useToastContext()
  const { searchQuery, setSearchQuery, filteredItems: searchedProspects } = useSearch(prospects)
  const { copyToClipboard } = useCopyToClipboard(addToast)

  const [sourceFilter, setSourceFilter] = useState('Todos')
  const [sortBy, setSortBy] = useState('score')

  const visibleProspects = useMemo(() => {
    const bySource =
      sourceFilter === 'Todos'
        ? searchedProspects
        : searchedProspects.filter((p) => (p.source || 'Inbound') === sourceFilter)

    return [...bySource].sort((a, b) => {
      if (sortBy === 'score') {
        return (Number(b.score) || 0) - (Number(a.score) || 0)
      }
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
  }, [searchedProspects, sourceFilter, sortBy])

  return (
    <section className="bg-paper-card dark:bg-obsidian-card rounded-md border border-paper-border dark:border-obsidian-border overflow-hidden transition-colors">
      {/* Barra de herramientas */}
      <div className="p-4 sm:p-5 border-b border-paper-border dark:border-obsidian-border bg-paper-surface/50 dark:bg-obsidian-surface/50 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Buscar prospectos por nombre, empresa o ID..."
          />
          <div className="relative shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-ink-muted dark:text-ink-lightMuted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Ordenar prospectos"
              className="w-full sm:w-auto pl-8 pr-7 py-2 text-xs font-medium bg-paper-card dark:bg-obsidian border border-paper-border dark:border-obsidian-border rounded-md text-ink dark:text-ink-light focus:outline-none focus:ring-2 focus:ring-vermilion/25 focus:border-vermilion dark:focus:border-vermilion-dark transition-colors"
            >
              <option value="score">Mayor score</option>
              <option value="value">Mayor valor</option>
              <option value="recent">Más recientes</option>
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
            {visibleProspects.length} de {prospects.length}
          </span>
        </div>
      </div>

      {/* Lista */}
      {prospects.length === 0 ? (
        <div className="text-center py-14 px-6">
          <Users className="w-10 h-10 mx-auto mb-3 text-ink-muted/40 dark:text-ink-lightMuted/40" />
          <p className="text-sm font-medium text-ink dark:text-ink-light">
            No hay prospectos calificados todavía
          </p>
          <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-1">
            Valida un lead desde la pestaña principal para promoverlo aquí.
          </p>
        </div>
      ) : visibleProspects.length === 0 ? (
        <div className="text-center py-14 px-6">
          <Users className="w-10 h-10 mx-auto mb-3 text-ink-muted/40 dark:text-ink-lightMuted/40" />
          <p className="text-sm font-medium text-ink dark:text-ink-light">
            No se encontraron prospectos
          </p>
          <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-1">
            Prueba con otro término de búsqueda o cambia el filtro de origen.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-paper-border dark:divide-obsidian-border">
          {visibleProspects.map((prospect) => {
            const isSelected = selectedProspect?.id === prospect.id

            return (
              <div
                key={prospect.id}
                onClick={() => setSelectedProspect(prospect)}
                className={`p-4 cursor-pointer transition-colors border-l-2 ${
                  isSelected
                    ? 'bg-paper-surface/75 dark:bg-obsidian-surface/85 border-l-signal-emerald dark:border-l-signal-emeraldDark'
                    : 'border-l-transparent hover:bg-paper-surface/40 dark:hover:bg-obsidian-surface/45'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <Avatar
                      firstName={prospect.firstName}
                      lastName={prospect.lastName}
                      size="xs"
                      color="emerald"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-ink dark:text-ink-light truncate">
                          {prospect.firstName} {prospect.lastName}
                        </h3>
                        <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-paper-surface dark:bg-obsidian-surface border border-paper-border dark:border-obsidian-border text-ink-muted dark:text-ink-lightMuted">
                          {prospect.source || 'Inbound'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted dark:text-ink-lightMuted mt-1">
                        <span className="inline-flex items-center gap-1 truncate">
                          <Building2 className="w-3 h-3 shrink-0" />
                          <span className="truncate">
                            {prospect.company || 'Sin empresa'}
                            {prospect.role ? ` · ${prospect.role}` : ''}
                          </span>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted dark:text-ink-lightMuted mt-1.5">
                        <span className="inline-flex items-center gap-1 min-w-0">
                          <Mail className="w-3 h-3 shrink-0" />
                          <span className="truncate max-w-[200px] sm:max-w-[230px]">
                            {prospect.email}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => copyToClipboard(prospect.email, 'Email', e)}
                            className="p-0.5 rounded hover:bg-paper-border/70 dark:hover:bg-obsidian-border text-ink-muted hover:text-ink dark:text-ink-lightMuted dark:hover:text-ink-light transition-colors"
                            title="Copiar email"
                            aria-label={`Copiar email de ${prospect.firstName}`}
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </span>
                        <span className="font-mono text-[11px]">{prospect.nationalId}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                          <Clock className="w-3 h-3" />
                          {prospect.convertedAt || prospect.createdAt}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Valor y score */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-1.5 shrink-0 pl-12 sm:pl-0">
                    <span className="font-mono text-sm font-semibold text-ink dark:text-ink-light tabular-nums">
                      {formatCurrency(prospect.dealValue)}
                    </span>
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-signal-emerald/10 text-signal-emerald dark:bg-signal-emeraldDark/15 dark:text-signal-emeraldDark tabular-nums">
                      {prospect.score || 60}/100
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default ProspectList
