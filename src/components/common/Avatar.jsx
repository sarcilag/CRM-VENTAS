function Avatar({ firstName = '', lastName = '', size = 'md', color = 'vermilion' }) {
  const sizes = {
    xs: 'w-9 h-9 text-xs',
    sm: 'w-12 h-12 text-base',
    md: 'w-16 h-16 text-xl',
  }

  const colors = {
    vermilion: 'bg-vermilion text-white dark:bg-vermilion-dark dark:text-obsidian',
    emerald: 'bg-signal-emerald text-white dark:bg-signal-emeraldDark dark:text-obsidian',
    ink: 'bg-ink text-paper dark:bg-obsidian-surface dark:text-ink-light border border-paper-border dark:border-obsidian-border',
    // Alias heredados para compatibilidad
    blue: 'bg-vermilion text-white dark:bg-vermilion-dark dark:text-obsidian',
    green: 'bg-signal-emerald text-white dark:bg-signal-emeraldDark dark:text-obsidian',
  }

  const initials = `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase()

  return (
    <div
      className={`${sizes[size] || sizes.md} ${colors[color] || colors.vermilion} rounded-md flex items-center justify-center font-mono font-semibold tracking-tight shrink-0`}
    >
      {initials}
    </div>
  )
}

export default Avatar
