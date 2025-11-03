function useLeadConversion({
  leads,
  setLeads,
  prospects,
  setProspects,
  selectedLead,
  setSelectedLead,
  setActiveTab,
  setSelectedProspect,
  addToast
}) {
  const convertToProspect = (leadId, score) => {
    // Encontrar el lead
    const lead = leads.find(l => l.id === leadId)
    if (!lead) return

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

    // Mostrar notificación de éxito
    addToast(`¡${lead.firstName} ${lead.lastName} convertido a prospecto!`, 'success')
    console.log('Lead convertido a prospecto:', lead)

    // Cambiar a la pestaña de prospectos después de 2 segundos
    setTimeout(() => {
      setActiveTab('prospects')
      setSelectedProspect(newProspect)
    }, 2000)
  }

  return { convertToProspect }
}

export default useLeadConversion
