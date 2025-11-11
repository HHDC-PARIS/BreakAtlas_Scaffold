import React from 'react'
export default function ListView({items}){
  return (
    <ul>
      {items.map(i=> <li key={i.id} className="p-2 border-b"> <strong>{i.title}</strong><div className="text-sm text-slate-400">{i.city} • {i.country}</div></li>)}
    </ul>
  )
}
