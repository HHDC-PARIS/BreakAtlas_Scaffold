import React from 'react'
export default function CalendarView({items}){
  const upcoming = items.filter(i=>i.datetime).sort((a,b)=>new Date(a.datetime)-new Date(b.datetime));
  return (
    <div>
      <h3 className="text-lg">Upcoming events</h3>
      {upcoming.length===0 && <p className="text-slate-400">No scheduled events</p>}
      <ul>
        {upcoming.map(ev=> <li key={ev.id} className="p-2 border-b">{ev.title} — <small>{new Date(ev.datetime).toLocaleString()}</small></li>)}
      </ul>
    </div>
  )
}
