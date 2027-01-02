import { useState, useMemo } from 'react'

function useSearch(items) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) {
      return items
    }

    const query = searchQuery.toLowerCase().trim()

    return items.filter((item) => {
      const fullName = `${item.firstName} ${item.lastName}`.toLowerCase()
      const email = (item.email || '').toLowerCase()
      const id = (item.nationalId || '').toLowerCase()
      const company = (item.company || '').toLowerCase()
      const role = (item.role || '').toLowerCase()

      return (
        fullName.includes(query) ||
        email.includes(query) ||
        id.includes(query) ||
        company.includes(query) ||
        role.includes(query)
      )
    })
  }, [items, searchQuery])

  return { searchQuery, setSearchQuery, filteredItems }
}

export default useSearch
