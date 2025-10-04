import React from 'react'

export default function SearchBar({query, setQuery}){
  return (
    <div className="mb-2">
      <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search recipes by name or keyword..." className="w-full p-2 rounded border" />
    </div>
  )
}
