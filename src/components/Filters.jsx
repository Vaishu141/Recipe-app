import React from 'react'

export default function Filters({categories, selected, setSelected}){
  return (
    <div className="flex items-center gap-2 mb-4">
      <select value={selected} onChange={e=>setSelected(e.target.value)} className="p-2 rounded border">
        <option value=''>All Categories</option>
        {categories.map(c=> <option key={c} value={c}>{c}</option>)}
      </select>
      <button onClick={()=>setSelected('')} className="p-2 rounded border">Clear</button>
    </div>
  )
}
