import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { CRMProvider, useCRM, CRM_STORAGE_KEY } from '../CRMContext'
import { leads as initialLeads, prospects as initialProspects } from '../../data/mockData'

describe('CRMContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('carga los leads y prospectos iniciales por defecto', () => {
    const { result } = renderHook(() => useCRM(), {
      wrapper: CRMProvider,
    })

    expect(result.current.leads).toHaveLength(initialLeads.length)
    expect(result.current.prospects).toHaveLength(initialProspects.length)
    expect(result.current.validationMode).toBe('deterministic')
  })

  it('agrega un nuevo lead, crea nota inicial y persiste en localStorage', () => {
    const { result } = renderHook(() => useCRM(), {
      wrapper: CRMProvider,
    })

    let created
    act(() => {
      created = result.current.addLead({
        firstName: 'Elena',
        lastName: 'Morales',
        company: 'Mercado Pago Ops',
        role: 'Directora Financiera',
        email: 'elena.morales@mp.com',
        phone: '+57 312 456-7890',
        nationalId: 'ID-L099',
        birthdate: '1991-06-12',
        source: 'Inbound',
        dealValue: 28000,
      })
    })

    expect(result.current.leads[0].email).toBe('elena.morales@mp.com')
    expect(result.current.leads[0].dealValue).toBe(28000)
    expect(result.current.leads[0].notes).toHaveLength(1)
    expect(result.current.selectedLead?.id).toBe(created.id)

    const saved = JSON.parse(localStorage.getItem(CRM_STORAGE_KEY))
    expect(saved.leads.some((l) => l.email === 'elena.morales@mp.com')).toBe(true)
  })

  it('agrega notas al historial de un lead y de un prospecto', () => {
    const { result } = renderHook(() => useCRM(), {
      wrapper: CRMProvider,
    })

    const leadId = result.current.leads[0].id
    const initialLeadNotes = result.current.leads[0].notes.length

    act(() => {
      result.current.addNote('lead', leadId, 'Llamada de descubrimiento agendada para el jueves.')
    })

    expect(result.current.leads[0].notes).toHaveLength(initialLeadNotes + 1)
    expect(result.current.leads[0].notes[0].text).toBe(
      'Llamada de descubrimiento agendada para el jueves.'
    )

    const prospectId = result.current.prospects[0].id
    const initialProspectNotes = result.current.prospects[0].notes.length

    act(() => {
      result.current.addNote('prospect', prospectId, 'Contrato revisado por legal.')
    })

    expect(result.current.prospects[0].notes).toHaveLength(initialProspectNotes + 1)
    expect(result.current.prospects[0].notes[0].text).toBe('Contrato revisado por legal.')
  })

  it('convierte un lead en prospecto con score, desglose y nota de validación', () => {
    const { result } = renderHook(() => useCRM(), {
      wrapper: CRMProvider,
    })

    const targetLead = result.current.leads[0]
    const initialLeadsCount = result.current.leads.length
    const initialProspectsCount = result.current.prospects.length

    const breakdown = [
      { key: 'registry', label: 'Registro nacional', points: 30, maxPoints: 30 },
      { key: 'judicial', label: 'Antecedentes judiciales', points: 25, maxPoints: 25 },
      { key: 'dealValue', label: 'Valor estimado del deal', points: 25, maxPoints: 25 },
      { key: 'completeness', label: 'Completitud del perfil', points: 16, maxPoints: 20 },
    ]

    act(() => {
      result.current.convertToProspect(targetLead.id, 96, {
        breakdown,
        metrics: { registryMs: 700, judicialMs: 600, scoreMs: 500 },
      })
    })

    expect(result.current.leads).toHaveLength(initialLeadsCount - 1)
    expect(result.current.prospects).toHaveLength(initialProspectsCount + 1)
    expect(result.current.prospects[0].id).toBe(targetLead.id)
    expect(result.current.prospects[0].status).toBe('approved')
    expect(result.current.prospects[0].score).toBe(96)
    expect(result.current.prospects[0].scoreBreakdown).toEqual(breakdown)
    expect(result.current.prospects[0].notes[0].type).toBe('validation')
  })

  it('restaura el dataset inicial y limpia cambios al ejecutar resetDemoData', () => {
    const { result } = renderHook(() => useCRM(), {
      wrapper: CRMProvider,
    })

    act(() => {
      result.current.addLead({
        firstName: 'Temporal',
        lastName: 'Demo',
        company: 'Acme',
        email: 'temporal@acme.com',
        phone: '+57 300 000-0000',
        nationalId: 'ID-TEMP',
        birthdate: '1990-01-01',
        source: 'Outbound',
        dealValue: 5000,
      })
      result.current.setValidationMode('random')
    })

    expect(result.current.leads).toHaveLength(initialLeads.length + 1)
    expect(result.current.validationMode).toBe('random')

    act(() => {
      result.current.resetDemoData()
    })

    expect(result.current.leads).toHaveLength(initialLeads.length)
    expect(result.current.prospects).toHaveLength(initialProspects.length)
    expect(result.current.validationMode).toBe('deterministic')
  })
})
