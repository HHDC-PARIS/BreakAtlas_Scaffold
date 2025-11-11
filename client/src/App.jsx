import React, {useEffect, useState} from 'react'
import MapView from './components/MapView'
import ListView from './components/ListView'
import CalendarView from './components/CalendarView'
import ProfileModal from './components/ProfileModal'
import ListingModal from './components/ListingModal'
import axios from 'axios'

const API = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

export default function App(){
  const [items,setItems] = useState([]);
  const [profileOpen,setProfileOpen] = useState(false);
  const [listOpen,setListOpen] = useState(false);

  useEffect(()=>{ fetchItems(); },[]);
  async function fetchItems(){ try{ const res = await axios.get(`${API}/listings`); setItems(res.data); }catch(e){ console.error(e); } }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <header className="p-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl">BreakAtlas</h1>
          <small>European Training Spots, Jams & Cyphers</small>
        </div>
        <div className="space-x-2">
          <button onClick={()=>setProfileOpen(true)} className="btn">Profile</button>
          <button onClick={()=>setListOpen(true)} className="btn">New</button>
        </div>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
        <div className="md:col-span-2 h-[70vh] border rounded">
          <MapView items={items} />
        </div>
        <div className="h-[70vh] overflow-auto border rounded p-2">
          <ListView items={items} />
        </div>
        <div className="md:col-span-3 mt-4">
          <CalendarView items={items} />
        </div>
      </main>

      <ProfileModal open={profileOpen} onClose={()=>setProfileOpen(false)} />
      <ListingModal open={listOpen} onClose={()=>setListOpen(false)} onSaved={fetchItems} />
    </div>
  )
}
