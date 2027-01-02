export function formatCurrency(amount) {
  const numeric = Number(amount) || 0
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(numeric)
}

export function formatShortTimestamp(date = new Date()) {
  const day = date.getDate()
  const month = date.toLocaleString('es-ES', { month: 'short' })
  const time = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
  return `${day} ${month}. ${time}`
}

function escapeCsvCell(value) {
  const str = String(value ?? '')
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function buildProspectsCsv(prospects) {
  const headers = [
    'ID',
    'Nombre',
    'Apellido',
    'Empresa',
    'Cargo',
    'Email',
    'Teléfono',
    'Origen',
    'Valor USD',
    'Score',
    'Fecha Creación',
    'Fecha Conversión',
  ]

  const rows = prospects.map((p) => [
    p.nationalId || p.id,
    p.firstName,
    p.lastName,
    p.company || '',
    p.role || '',
    p.email,
    p.phone,
    p.source || 'Inbound',
    Number(p.dealValue) || 0,
    p.score ?? '',
    p.createdAt || '',
    p.convertedAt || p.createdAt || '',
  ])

  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ]

  return `\uFEFF${lines.join('\r\n')}`
}

export function downloadProspectsCsv(prospects, filename = 'prospectos-calificados.csv') {
  const csvContent = buildProspectsCsv(prospects)
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
