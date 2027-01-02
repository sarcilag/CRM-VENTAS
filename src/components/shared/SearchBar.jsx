import { Search, X } from 'lucide-react'

function SearchBar({ value, onChange, placeholder = 'Buscar...' }) {
  return (
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full pl-9 pr-9 py-2 text-sm bg-paper-card dark:bg-obsidian border border-paper-border dark:border-obsidian-border rounded-md text-ink dark:text-ink-light placeholder-ink-muted/70 dark:placeholder-ink-lightMuted/70 focus:outline-none focus:ring-2 focus:ring-vermilion/25 focus:border-vermilion dark:focus:ring-vermilion-dark/30 dark:focus:border-vermilion-dark transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Limpiar búsqueda"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-ink-muted hover:text-ink dark:text-ink-lightMuted dark:hover:text-ink-light transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}

export default SearchBar
