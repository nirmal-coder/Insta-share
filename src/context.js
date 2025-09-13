import {createContext, useState} from 'react'

export const SearchContext = createContext()

const SearchProvider = ({children}) => {
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = () => {
    setSearchQuery(searchInput)
  }
  return (
    <SearchContext.Provider
      value={{searchInput, setSearchInput, handleSearch, searchQuery}}
    >
      {children}
    </SearchContext.Provider>
  )
}

export default SearchProvider
