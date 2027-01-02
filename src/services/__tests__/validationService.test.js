import { describe, it, expect } from 'vitest'
import {
  validateNationalRegistry,
  validateJudicialRecords,
  validateProspectScore,
  calculateScoreBreakdown,
  getScoreTier,
} from '../validationService'

const validLead = {
  id: 1,
  firstName: 'Camila',
  lastName: 'Restrepo',
  email: 'camila.restrepo@kushkipagos.co',
  phone: '+57 310 482-9104',
  nationalId: 'ID-L001',
  birthdate: '1990-05-15',
  company: 'Kushki Colombia',
  role: 'Directora de Operaciones',
  dealValue: 42000,
}

const invalidRegistryLead = {
  ...validLead,
  id: 5,
  firstName: 'Pedro',
  lastName: 'Martínez',
  email: 'pedro.invalido@example.com',
  nationalId: 'ID-L005',
}

describe('validationService (modo determinista)', () => {
  it('aprueba Registro Nacional para un lead válido y devuelve elapsedMs', async () => {
    const result = await validateNationalRegistry(validLead, {
      mode: 'deterministic',
      fast: true,
    })

    expect(result.success).toBe(true)
    expect(result.code).toBe('REGISTRY_VERIFIED')
    expect(typeof result.elapsedMs).toBe('number')
    expect(result.elapsedMs).toBeGreaterThanOrEqual(1)
  })

  it('rechaza Registro Nacional cuando el email contiene "invalido"', async () => {
    const result = await validateNationalRegistry(invalidRegistryLead, {
      mode: 'deterministic',
      fast: true,
    })

    expect(result.success).toBe(false)
    expect(result.code).toBe('NOT_FOUND_IN_REGISTRY')
    expect(result.message).toMatch(/padrón nacional/i)
  })

  it('aprueba Antecedentes Judiciales para un lead estándar y rechaza alerta determinista', async () => {
    const okResult = await validateJudicialRecords(validLead, {
      mode: 'deterministic',
      fast: true,
    })
    expect(okResult.success).toBe(true)
    expect(okResult.code).toBe('CLEAR_RECORD')

    const alertResult = await validateJudicialRecords(
      { ...validLead, email: 'alerta.judicial@example.com' },
      { mode: 'deterministic', fast: true }
    )
    expect(alertResult.success).toBe(false)
    expect(alertResult.code).toBe('JUDICIAL_ALERT')
  })

  it('calcula el desglose transparente de 4 factores que suma exactamente el score total', async () => {
    const { totalScore, breakdown } = calculateScoreBreakdown(validLead, {
      registry: { success: true },
      judicial: { success: true },
    })

    expect(breakdown).toHaveLength(4)
    const sum = breakdown.reduce((acc, factor) => acc + factor.points, 0)
    expect(sum).toBe(totalScore)
    expect(totalScore).toBe(100)

    const scoreResult = await validateProspectScore(
      validLead,
      { registry: { success: true }, judicial: { success: true } },
      { mode: 'deterministic', fast: true }
    )

    expect(scoreResult.success).toBe(true)
    expect(scoreResult.score).toBe(100)
    expect(scoreResult.tier.key).toBe('excellent')
    expect(scoreResult.breakdown).toHaveLength(4)
    expect(typeof scoreResult.elapsedMs).toBe('number')
  })

  it('rechaza score cuando el resultado no supera el umbral de 60 puntos', async () => {
    const lowScoreLead = {
      ...validLead,
      email: 'score.bajo@example.com',
      dealValue: 1000,
    }

    const scoreResult = await validateProspectScore(
      lowScoreLead,
      { registry: { success: true }, judicial: { success: true } },
      { mode: 'deterministic', fast: true }
    )

    expect(scoreResult.success).toBe(false)
    expect(scoreResult.score).toBeLessThanOrEqual(60)
    expect(scoreResult.tier.key).toBe('rejected')
  })

  it('clasifica correctamente los rangos de score en getScoreTier', () => {
    expect(getScoreTier(95).key).toBe('excellent')
    expect(getScoreTier(82).key).toBe('good')
    expect(getScoreTier(68).key).toBe('basic')
    expect(getScoreTier(55).key).toBe('rejected')
  })
})
