const SOURCE_BADGE_MAP = {
  Inbound:
    'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/60',
  Referral:
    'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60',
  Outbound:
    'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700',
  Event:
    'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
}

const SOURCE_BAR_MAP = {
  Inbound: 'bg-sky-500 dark:bg-sky-400',
  Referral: 'bg-indigo-500 dark:bg-indigo-400',
  Outbound: 'bg-slate-500 dark:bg-slate-400',
  Event: 'bg-amber-500 dark:bg-amber-400',
}

export function getSourceBadgeClass(source = 'Inbound') {
  return SOURCE_BADGE_MAP[source] || SOURCE_BADGE_MAP.Inbound
}

export function getSourceBarClass(source = 'Inbound') {
  return SOURCE_BAR_MAP[source] || 'bg-cobalt-600 dark:bg-cobalt-400'
}
