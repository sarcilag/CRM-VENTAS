import { useState, useMemo } from 'react'

function useSearch(items) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) {
      return items
    }

    const query = searchQuery.toLowerCase()
    
    return items.filter(item => {
      const fullName = `${item.firstName} ${item.lastName}`.toLowerCase()
      const email = item.email.toLowerCase()
      const id = item.nationalId?.toLowerCase() || ''
      
      return fullName.includes(query) || email.includes(query) || id.includes(query)
    })
  }, [items, searchQuery])

  return { searchQuery, setSearchQuery, filteredItems }
}

export default useSearch
