// Simula una llamada a sistema externo con delay
const simulateExternalCall = (delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(resolve, delay)
  })
}

// Simula validación de registro nacional
export const validateNationalRegistry = async (lead) => {
  await simulateExternalCall(1500)
  
  // Simulación: 90% de probabilidad de éxito
  const isValid = Math.random() > 0.1
  
  return {
    success: isValid,
    message: isValid 
      ? 'Persona encontrada en registro nacional' 
      : 'Persona no encontrada en registro nacional'
  }
}

// Simula validación de antecedentes judiciales
export const validateJudicialRecords = async (lead) => {
  await simulateExternalCall(1200)
  
  // Simulación: 95% sin antecedentes
  const hasNoRecords = Math.random() > 0.05
  
  return {
    success: hasNoRecords,
    message: hasNoRecords 
      ? 'Sin antecedentes judiciales' 
      : 'Tiene antecedentes judiciales'
  }
}

// Simula sistema interno de calificación (requiere resultados previos)
export const validateProspectScore = async (lead, previousResults) => {
  await simulateExternalCall(1000)
  
  // Genera score con distribución más favorable (60-100)
  const score = Math.floor(Math.random() * 41) + 60 // Entre 60 y 100
  const isValid = score > 60
  
  return {
    success: isValid,
    score,
    message: `Score de calificación: ${score}/100 ${isValid ? '(Aprobado)' : '(Rechazado)'}`
  }
}
