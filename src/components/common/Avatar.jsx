function Avatar({ firstName = '', lastName = '', size = 'md', color = 'cobalt' }) {
  const sizes = {
    xs: 'w-9 h-9 text-xs rounded-xl',
    sm: 'w-12 h-12 text-base rounded-xl',
    md: 'w-16 h-16 text-xl rounded-2xl',
  }

  const colors = {
    cobalt: 'bg-cobalt-600 text-white dark:bg-cobalt-500 dark:text-white shadow-sm shadow-cobalt-600/20',
    emerald: 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-white shadow-sm shadow-emerald-600/20',
    indigo: 'bg-indigo-500 text-white dark:bg-indigo-500 dark:text-white shadow-sm shadow-indigo-500/20',
    slate: 'bg-slate-100 text-slate-700 border border-slate-200 dark:bg-night-subtle dark:text-slate-200 dark:border-night-borderStrong',
    // Alias heredados para compatibilidad
    blue: 'bg-cobalt-600 text-white dark:bg-cobalt-500 dark:text-white shadow-sm shadow-cobalt-600/20',
    green: 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-white shadow-sm shadow-emerald-600/20',
    ink: 'bg-slate-100 text-slate-700 border border-slate-200 dark:bg-night-subtle dark:text-slate-200 dark:border-night-borderStrong',
  }

  const initials = `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase()

  return (
    <div
      className={`${sizes[size] || sizes.md} ${colors[color] || colors.cobalt} flex items-center justify-center font-mono font-semibold tracking-tight shrink-0`}
    >
      {initials}
    </div>
  )
}

export default Avatar
