// Motor de calificación en 3 etapas:
// 1 y 2 (Registro Nacional + Antecedentes Judiciales) corren en paralelo.
// 3 (Score interno con desglose de 4 factores) corre solo si 1 y 2 aprueban.

const simulateExternalCall = (delay = 700) => {
  if (delay <= 0) return Promise.resolve()
  return new Promise((resolve) => {
    setTimeout(resolve, delay)
  })
}

const getNow = () => {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now()
  }
  return Date.now()
}

export const getScoreTier = (score) => {
  if (score >= 90) return { key: 'excellent', label: 'Excelente', range: '90-100' }
  if (score >= 75) return { key: 'good', label: 'Bueno', range: '75-89' }
  if (score > 60) return { key: 'basic', label: 'Básico', range: '61-74' }
  return { key: 'rejected', label: 'Insuficiente', range: '0-60' }
}

export const calculateScoreBreakdown = (lead = {}, previousResults = {}) => {
  const registryPassed = previousResults?.registry?.success !== false
  const judicialPassed = previousResults?.judicial?.success !== false

  const registryPoints = registryPassed ? 30 : 0
  const judicialPoints = judicialPassed ? 25 : 0

  const dealValue = Number(lead?.dealValue) || 0
  let dealPoints = 9
  if (dealValue >= 40000) dealPoints = 25
  else if (dealValue >= 25000) dealPoints = 21
  else if (dealValue >= 15000) dealPoints = 17
  else if (dealValue >= 8000) dealPoints = 13

  // 4 puntos por cada campo completo (máximo 20)
  const fields = [
    Boolean(lead?.email?.trim()),
    Boolean(lead?.phone?.trim()),
    Boolean(lead?.company?.trim()),
    Boolean(lead?.role?.trim()),
    Boolean(lead?.nationalId?.trim() && lead?.birthdate),
  ]
  const completenessPoints = fields.filter(Boolean).length * 4

  // Caso determinista opcional para probar rechazo por score bajo
  const emailLower = (lead?.email || '').toLowerCase()
  const isLowScoreDemo = emailLower.includes('bajo')

  const finalDealPoints = isLowScoreDemo ? 2 : dealPoints
  const finalCompletenessPoints = isLowScoreDemo ? 1 : completenessPoints

  const breakdown = [
    { key: 'registry', label: 'Registro nacional', points: registryPoints, maxPoints: 30 },
    { key: 'judicial', label: 'Antecedentes judiciales', points: judicialPoints, maxPoints: 25 },
    { key: 'dealValue', label: 'Valor estimado del deal', points: finalDealPoints, maxPoints: 25 },
    { key: 'completeness', label: 'Completitud del perfil', points: finalCompletenessPoints, maxPoints: 20 },
  ]

  const totalScore = breakdown.reduce((sum, item) => sum + item.points, 0)

  return {
    totalScore,
    breakdown,
  }
}

// Etapa 1: Validación de registro nacional
export const validateNationalRegistry = async (lead = {}, options = {}) => {
  const { mode = 'deterministic', fast = false } = options
  const start = getNow()
  const delay = fast ? 0 : 650 + Math.floor(Math.random() * 280)
  await simulateExternalCall(delay)

  const elapsedMs = Math.max(1, Math.round(getNow() - start))
  const email = (lead?.email || '').toLowerCase()
  const nationalId = (lead?.nationalId || '').toUpperCase()

  let isValid
  if (mode === 'random') {
    isValid = Math.random() > 0.12
  } else {
    isValid = !email.includes('invalido') && !nationalId.includes('ERR')
  }

  return {
    success: isValid,
    code: isValid ? 'REGISTRY_VERIFIED' : 'NOT_FOUND_IN_REGISTRY',
    elapsedMs,
    message: isValid
      ? 'Identidad confirmada en el padrón nacional'
      : 'Documento o titular no encontrado en el padrón nacional',
  }
}

// Etapa 2: Validación de antecedentes judiciales
export const validateJudicialRecords = async (lead = {}, options = {}) => {
  const { mode = 'deterministic', fast = false } = options
  const start = getNow()
  const delay = fast ? 0 : 520 + Math.floor(Math.random() * 260)
  await simulateExternalCall(delay)

  const elapsedMs = Math.max(1, Math.round(getNow() - start))
  const email = (lead?.email || '').toLowerCase()

  let hasNoRecords
  if (mode === 'random') {
    hasNoRecords = Math.random() > 0.08
  } else {
    hasNoRecords = !email.includes('judicial')
  }

  return {
    success: hasNoRecords,
    code: hasNoRecords ? 'CLEAR_RECORD' : 'JUDICIAL_ALERT',
    elapsedMs,
    message: hasNoRecords
      ? 'Sin antecedentes judiciales registrados'
      : 'Se detectaron alertas en registros judiciales',
  }
}

// Etapa 3: Cálculo transparente de score interno (requiere etapas previas aprobadas)
export const validateProspectScore = async (lead = {}, previousResults = {}, options = {}) => {
  const { mode = 'deterministic', fast = false } = options
  const start = getNow()
  const delay = fast ? 0 : 480 + Math.floor(Math.random() * 220)
  await simulateExternalCall(delay)

  const elapsedMs = Math.max(1, Math.round(getNow() - start))
  const { totalScore, breakdown } = calculateScoreBreakdown(lead, previousResults)

  let score = totalScore
  let finalBreakdown = breakdown

  if (mode === 'random') {
    // Aplica una variación controlada en los factores de negocio manteniendo la suma exacta
    const variance = Math.floor(Math.random() * 17) - 8 // -8 a +8
    const dealFactor = breakdown.find((f) => f.key === 'dealValue')
    const adjustedDeal = Math.max(2, Math.min(25, dealFactor.points + variance))
    finalBreakdown = breakdown.map((item) =>
      item.key === 'dealValue' ? { ...item, points: adjustedDeal } : item
    )
    score = finalBreakdown.reduce((sum, item) => sum + item.points, 0)
  }

  const isValid = score > 60
  const tier = getScoreTier(score)

  return {
    success: isValid,
    score,
    tier,
    breakdown: finalBreakdown,
    elapsedMs,
    message: `Score calculado: ${score}/100 (${isValid ? tier.label : 'Rechazado'})`,
  }
}
