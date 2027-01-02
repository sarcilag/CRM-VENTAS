import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { leads as initialLeads, prospects as initialProspects } from '../data/mockData'
import {
  validateNationalRegistry,
  validateJudicialRecords,
  validateProspectScore,
} from '../services/validationService'
import { formatShortTimestamp } from '../utils/formatters'

export const CRM_STORAGE_KEY = 'crm_ventas_state_v2'

const CRMContext = createContext(null)

function cloneInitialData(items) {
  return items.map((item) => ({
    ...item,
    notes: Array.isArray(item.notes) ? item.notes.map((n) => ({ ...n })) : [],
    scoreBreakdown: Array.isArray(item.scoreBreakdown)
      ? item.scoreBreakdown.map((b) => ({ ...b }))
      : undefined,
    validationMetrics: item.validationMetrics ? { ...item.validationMetrics } : undefined,
  }))
}

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(CRM_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || !Array.isArray(parsed.leads) || !Array.isArray(parsed.prospects)) {
      return null
    }
    return {
      leads: parsed.leads,
      prospects: parsed.prospects,
      validationMode:
        parsed.validationMode === 'random' ? 'random' : 'deterministic',
    }
  } catch {
    return null
  }
}

function createNoteEntry(text, { author = 'Equipo Comercial', type = 'note' } = {}) {
  return {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text: text.trim(),
    author,
    timestamp: formatShortTimestamp(),
    type,
  }
}

export function CRMProvider({ children }) {
  const initialSnapshot = useMemo(() => loadPersistedState(), [])

  const [leads, setLeads] = useState(
    () => initialSnapshot?.leads ?? cloneInitialData(initialLeads)
  )
  const [prospects, setProspects] = useState(
    () => initialSnapshot?.prospects ?? cloneInitialData(initialProspects)
  )
  const [validationMode, setValidationMode] = useState(
    () => initialSnapshot?.validationMode ?? 'deterministic'
  )

  const [selectedLeadId, setSelectedLeadId] = useState(
    () => (initialSnapshot?.leads ?? initialLeads)[0]?.id ?? null
  )
  const [selectedProspectId, setSelectedProspectId] = useState(
    () => (initialSnapshot?.prospects ?? initialProspects)[0]?.id ?? null
  )
  const [activeTab, setActiveTab] = useState('leads')
  const [validatingLeads, setValidatingLeads] = useState({})
  const [validationStatuses, setValidationStatuses] = useState({})

  const timersRef = useRef([])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId))
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(
        CRM_STORAGE_KEY,
        JSON.stringify({ leads, prospects, validationMode })
      )
    } catch {
      // Ignorar errores de cuota o modo privado
    }
  }, [leads, prospects, validationMode])

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? null,
    [leads, selectedLeadId]
  )

  const selectedProspect = useMemo(
    () => prospects.find((p) => p.id === selectedProspectId) ?? null,
    [prospects, selectedProspectId]
  )

  const setSelectedLead = useCallback((leadOrNull) => {
    setSelectedLeadId(leadOrNull ? leadOrNull.id : null)
  }, [])

  const setSelectedProspect = useCallback((prospectOrNull) => {
    setSelectedProspectId(prospectOrNull ? prospectOrNull.id : null)
  }, [])

  const addLead = useCallback((leadData) => {
    const now = new Date()
    const createdAt = formatShortTimestamp(now)
    const numericDeal = Math.max(0, Number(leadData.dealValue) || 0)

    const allIds = [...leads.map((l) => l.id), ...prospects.map((p) => p.id)]
    const maxId = allIds.length > 0 ? Math.max(...allIds) : 0

    const newLead = {
      id: maxId + 1,
      firstName: leadData.firstName?.trim() || '',
      lastName: leadData.lastName?.trim() || '',
      email: leadData.email?.trim() || '',
      phone: leadData.phone?.trim() || '',
      nationalId: leadData.nationalId?.trim() || `ID-L${String(maxId + 1).padStart(3, '0')}`,
      birthdate: leadData.birthdate || '',
      company: leadData.company?.trim() || 'Cuenta independiente',
      role: leadData.role?.trim() || 'Contacto principal',
      source: leadData.source || 'Inbound',
      dealValue: numericDeal,
      createdAt,
      createdAtIso: now.toISOString(),
      status: 'pending',
      notes: [
        createNoteEntry('Lead registrado manualmente en el pipeline.', {
          author: 'Sistema',
          type: 'system',
        }),
      ],
    }

    setLeads((prevLeads) => [newLead, ...prevLeads])
    setSelectedLeadId(newLead.id)
    setActiveTab('leads')

    return newLead
  }, [leads, prospects])

  const addNote = useCallback((entityType, entityId, text, options = {}) => {
    const trimmed = text?.trim()
    if (!trimmed) return null

    const entry = createNoteEntry(trimmed, options)

    if (entityType === 'lead') {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === entityId
            ? { ...lead, notes: [entry, ...(lead.notes || [])] }
            : lead
        )
      )
    } else if (entityType === 'prospect') {
      setProspects((prev) =>
        prev.map((prospect) =>
          prospect.id === entityId
            ? { ...prospect, notes: [entry, ...(prospect.notes || [])] }
            : prospect
        )
      )
    }

    return entry
  }, [])

  const convertToProspect = useCallback((leadId, score, validationMeta = null) => {
    const lead = leads.find((l) => l.id === leadId)
    if (!lead) return null

    const convertedAt = formatShortTimestamp()
    const finalScore = typeof score === 'number' ? score : 75

    const conversionNote = createNoteEntry(
      `Calificación aprobada con score ${finalScore}/100. Promovido a prospecto calificado.`,
      { author: 'Motor de Calificación', type: 'validation' }
    )

    const newProspect = {
      ...lead,
      status: 'approved',
      score: finalScore,
      convertedAt,
      scoreBreakdown: validationMeta?.breakdown || lead.scoreBreakdown,
      validationMetrics: validationMeta?.metrics || lead.validationMetrics,
      notes: [conversionNote, ...(lead.notes || [])],
    }

    setLeads((prevLeads) => prevLeads.filter((l) => l.id !== leadId))
    setProspects((prevProspects) => [newProspect, ...prevProspects])

    if (selectedLeadId === leadId) {
      setSelectedLeadId(null)
    }
    setSelectedProspectId(newProspect.id)

    return newProspect
  }, [leads, selectedLeadId])

  const validateLead = useCallback(async (lead, notify) => {
    if (!lead || validatingLeads[lead.id]) return null

    setValidatingLeads((prev) => ({ ...prev, [lead.id]: true }))
    if (notify) {
      notify(`Ejecutando validación para ${lead.firstName} ${lead.lastName}...`, 'info')
    }

    setValidationStatuses((prev) => ({
      ...prev,
      [lead.id]: {
        registry: 'loading',
        judicial: 'loading',
        score: null,
        registryMs: null,
        judicialMs: null,
        scoreMs: null,
        registryMessage: 'Consultando padrón nacional...',
        judicialMessage: 'Consultando registros judiciales...',
        scoreMessage: null,
        scoreValue: null,
        breakdown: null,
        mode: validationMode,
      },
    }))

    try {
      const options = { mode: validationMode }
      const [registryResult, judicialResult] = await Promise.all([
        validateNationalRegistry(lead, options),
        validateJudicialRecords(lead, options),
      ])

      setValidationStatuses((prev) => ({
        ...prev,
        [lead.id]: {
          ...prev[lead.id],
          registry: registryResult.success ? 'success' : 'error',
          judicial: judicialResult.success ? 'success' : 'error',
          registryMs: registryResult.elapsedMs,
          judicialMs: judicialResult.elapsedMs,
          registryMessage: registryResult.message,
          judicialMessage: judicialResult.message,
        },
      }))

      if (!registryResult.success || !judicialResult.success) {
        const failureReasons = []
        if (!registryResult.success) failureReasons.push(registryResult.message)
        if (!judicialResult.success) failureReasons.push(judicialResult.message)
        const failureText = `Validación rechazada: ${failureReasons.join(' | ')}.`

        setLeads((prev) =>
          prev.map((item) =>
            item.id === lead.id
              ? {
                  ...item,
                  status: 'rejected',
                  notes: [
                    createNoteEntry(failureText, {
                      author: 'Motor de Calificación',
                      type: 'validation',
                    }),
                    ...(item.notes || []),
                  ],
                }
              : item
          )
        )

        if (notify) {
          notify(`Rechazado: ${failureReasons[0]}`, 'error')
        }
        return { success: false, registryResult, judicialResult }
      }

      setValidationStatuses((prev) => ({
        ...prev,
        [lead.id]: {
          ...prev[lead.id],
          score: 'loading',
          scoreMessage: 'Calculando score de 4 factores...',
        },
      }))

      const scoreResult = await validateProspectScore(
        lead,
        { registry: registryResult, judicial: judicialResult },
        options
      )

      setValidationStatuses((prev) => ({
        ...prev,
        [lead.id]: {
          ...prev[lead.id],
          score: scoreResult.success ? 'success' : 'error',
          scoreMs: scoreResult.elapsedMs,
          scoreMessage: scoreResult.message,
          scoreValue: scoreResult.score,
          breakdown: scoreResult.breakdown,
        },
      }))

      if (!scoreResult.success) {
        setLeads((prev) =>
          prev.map((item) =>
            item.id === lead.id
              ? {
                  ...item,
                  status: 'rejected',
                  notes: [
                    createNoteEntry(
                      `Score insuficiente (${scoreResult.score}/100). Requiere más de 60 puntos.`,
                      { author: 'Motor de Calificación', type: 'validation' }
                    ),
                    ...(item.notes || []),
                  ],
                }
              : item
          )
        )

        if (notify) {
          notify(`Score insuficiente: ${scoreResult.score}/100`, 'error')
        }
        return { success: false, registryResult, judicialResult, scoreResult }
      }

      if (notify) {
        notify(
          `Calificación aprobada (${scoreResult.score}/100). Promoviendo a prospecto...`,
          'success'
        )
      }

      const validationMeta = {
        breakdown: scoreResult.breakdown,
        metrics: {
          registryMs: registryResult.elapsedMs,
          judicialMs: judicialResult.elapsedMs,
          scoreMs: scoreResult.elapsedMs,
        },
      }

      const convertTimer = setTimeout(() => {
        const prospect = convertToProspect(lead.id, scoreResult.score, validationMeta)
        if (prospect) {
          if (notify) {
            notify(
              `${prospect.firstName} ${prospect.lastName} ahora es prospecto calificado.`,
              'success'
            )
          }
          const tabTimer = setTimeout(() => {
            setActiveTab('prospects')
            setSelectedProspectId(prospect.id)
          }, 900)
          timersRef.current.push(tabTimer)
        }
      }, 850)
      timersRef.current.push(convertTimer)

      return { success: true, registryResult, judicialResult, scoreResult }
    } catch (error) {
      console.error('Error en validación:', error)
      if (notify) {
        notify('Ocurrió un error al ejecutar la validación.', 'error')
      }
      return { success: false, error }
    } finally {
      setValidatingLeads((prev) => {
        const next = { ...prev }
        delete next[lead.id]
        return next
      })
    }
  }, [validatingLeads, validationMode, convertToProspect])

  const resetDemoData = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []

    const freshLeads = cloneInitialData(initialLeads)
    const freshProspects = cloneInitialData(initialProspects)

    try {
      localStorage.removeItem(CRM_STORAGE_KEY)
    } catch {
      // Ignorar errores de storage
    }

    setLeads(freshLeads)
    setProspects(freshProspects)
    setValidationMode('deterministic')
    setValidationStatuses({})
    setValidatingLeads({})
    setSelectedLeadId(freshLeads[0]?.id ?? null)
    setSelectedProspectId(freshProspects[0]?.id ?? null)
    setActiveTab('leads')
  }, [])

  const value = useMemo(
    () => ({
      leads,
      prospects,
      selectedLead,
      selectedProspect,
      activeTab,
      validationMode,
      validatingLeads,
      validationStatuses,

      setLeads,
      setProspects,
      setSelectedLead,
      setSelectedProspect,
      setActiveTab,
      setValidationMode,

      addLead,
      addNote,
      convertToProspect,
      validateLead,
      resetDemoData,
    }),
    [
      leads,
      prospects,
      selectedLead,
      selectedProspect,
      activeTab,
      validationMode,
      validatingLeads,
      validationStatuses,
      setSelectedLead,
      setSelectedProspect,
      addLead,
      addNote,
      convertToProspect,
      validateLead,
      resetDemoData,
    ]
  )

  return <CRMContext.Provider value={value}>{children}</CRMContext.Provider>
}

export function useCRM() {
  const context = useContext(CRMContext)
  if (!context) {
    throw new Error('useCRM debe ser usado dentro de CRMProvider')
  }
  return context
}
