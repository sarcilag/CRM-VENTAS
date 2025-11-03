import { createContext, useContext, useState } from 'react'
import { leads as initialLeads, prospects as initialProspects } from '../data/mockData'

const CRMContext = createContext(null)

export function CRMProvider({ children }) {
  const [leads, setLeads] = useState(initialLeads)
  const [prospects, setProspects] = useState(initialProspects)
  const [selectedLead, setSelectedLead] = useState(null)
  const [selectedProspect, setSelectedProspect] = useState(null)
  const [activeTab, setActiveTab] = useState('leads')

  const addLead = (leadData) => {
    // Generar nuevo ID basado en el ID más alto existente
    const maxId = leads.length > 0 ? Math.max(...leads.map(l => l.id)) : 0
    const newId = maxId + 1
    
    // Crear fecha de creación formateada
    const now = new Date()
    const day = now.getDate()
    const month = now.toLocaleString('es-ES', { month: 'short' })
    const time = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    const createdAt = `${day} ${month}. ${time}`
    
    // Crear el nuevo lead
    const newLead = {
      id: newId,
      ...leadData,
      createdAt,
      status: 'pending'
    }
    
    // Agregar al inicio de la lista de leads
    setLeads(prevLeads => [newLead, ...prevLeads])
    
    return newLead
  }

  const convertToProspect = (leadId, score) => {
    // Encontrar el lead
    const lead = leads.find(l => l.id === leadId)
    if (!lead) return null

    // Si el lead convertido es el seleccionado, limpiar la selección
    if (selectedLead?.id === leadId) {
      setSelectedLead(null)
    }

    // Crear el nuevo prospecto
    const newProspect = { ...lead, status: 'approved', score: score || 60 }

    // Remover de leads
    setLeads(prevLeads => prevLeads.filter(l => l.id !== leadId))
    
    // Agregar a prospects al inicio de la lista
    setProspects(prevProspects => [newProspect, ...prevProspects])

    console.log('Lead convertido a prospecto:', lead)

    // Cambiar a la pestaña de prospectos después de 2 segundos
    setTimeout(() => {
      setActiveTab('prospects')
      setSelectedProspect(newProspect)
    }, 2000)

    return newProspect
  }

  const value = {
    // Estado
    leads,
    prospects,
    selectedLead,
    selectedProspect,
    activeTab,
    
    // Setters
    setLeads,
    setProspects,
    setSelectedLead,
    setSelectedProspect,
    setActiveTab,
    
    // Acciones
    addLead,
    convertToProspect
  }

  return <CRMContext.Provider value={value}>{children}</CRMContext.Provider>
}

export function useCRM() {
  const context = useContext(CRMContext)
  if (!context) {
    throw new Error('useCRM debe ser usado dentro de CRMProvider')
  }
  return context
}
