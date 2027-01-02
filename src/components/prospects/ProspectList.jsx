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
import { getSourceBadgeClass } from '../../utils/channelStyles'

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
    <section className="bg-white dark:bg-night-panel rounded-2xl border border-slate-200 dark:border-night-border shadow-card overflow-hidden transition-colors">
      {/* Barra de búsqueda y filtros */}
      <div className="p-4 sm:p-5 border-b border-slate-200/80 dark:border-night-border bg-slate-50/60 dark:bg-night-subtle/40 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Buscar prospectos por nombre, empresa o ID..."
          />
          <div className="relative shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Ordenar prospectos"
              className="w-full sm:w-auto pl-8 pr-7 py-2 text-xs font-medium bg-white dark:bg-night-canvas border border-slate-200 dark:border-night-borderStrong rounded-xl text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-cobalt-500/25 focus:border-cobalt-600 dark:focus:border-cobalt-400 transition-colors"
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
            {visibleProspects.length} de {prospects.length}
          </span>
        </div>
      </div>

      {/* Lista */}
      {prospects.length === 0 ? (
        <div className="text-center py-14 px-6">
          <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-night-subtle flex items-center justify-center mx-auto mb-3">
            <Users className="w-5 h-5 text-slate-400 dark:text-slate-500" />
          </div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            No hay prospectos aprobados todavía
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Valida un lead desde la vista principal para promoverlo aquí.
          </p>
        </div>
      ) : visibleProspects.length === 0 ? (
        <div className="text-center py-14 px-6">
          <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-night-subtle flex items-center justify-center mx-auto mb-3">
            <Users className="w-5 h-5 text-slate-400 dark:text-slate-500" />
          </div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            No se encontraron prospectos
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Prueba con otro término de búsqueda o cambia el filtro de origen.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-night-border">
          {visibleProspects.map((prospect) => {
            const isSelected = selectedProspect?.id === prospect.id

            return (
              <div
                key={prospect.id}
                onClick={() => setSelectedProspect(prospect)}
                className={`p-4 sm:px-5 cursor-pointer transition-colors border-l-[3px] ${
                  isSelected
                    ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-l-emerald-600 dark:border-l-emerald-400'
                    : 'border-l-transparent hover:bg-slate-50/80 dark:hover:bg-night-subtle/40'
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
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50 truncate">
                          {prospect.firstName} {prospect.lastName}
                        </h3>
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${getSourceBadgeClass(
                            prospect.source
                          )}`}
                        >
                          {prospect.source || 'Inbound'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-300 mt-1">
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <Building2 className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                          <span className="truncate">
                            {prospect.company || 'Sin empresa'}
                            {prospect.role ? ` · ${prospect.role}` : ''}
                          </span>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                        <span className="inline-flex items-center gap-1 min-w-0">
                          <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate max-w-[200px] sm:max-w-[230px]">
                            {prospect.email}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => copyToClipboard(prospect.email, 'Email', e)}
                            className="p-0.5 rounded hover:bg-slate-200/70 dark:hover:bg-night-subtle text-slate-400 hover:text-cobalt-600 dark:hover:text-cobalt-400 transition-colors"
                            title="Copiar email"
                            aria-label={`Copiar email de ${prospect.firstName}`}
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </span>
                        <span className="font-mono text-[11px]">{prospect.nationalId}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {prospect.convertedAt || prospect.createdAt}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Valor y score */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-1.5 shrink-0 pl-12 sm:pl-0">
                    <span className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-50 tabular-nums">
                      {formatCurrency(prospect.dealValue)}
                    </span>
                    <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60 tabular-nums">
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
