import React from 'react'
import axios from 'axios'
const API = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

export default function ListingModal({open,onClose,onSaved}){
  if(!open) return null;
  async function handleSave(e){
    e.preventDefault();
    const form = new FormData(e.target);
    try{
      const token = localStorage.getItem('breakatlas.token');
      const res = await axios.post(`${API}/listings`, form, { headers: { Authorization: token ? `Bearer ${token}` : '' } });
      onSaved && onSaved();
      onClose();
    }catch(err){ alert('Save failed'); }
  }
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <form onSubmit={handleSave} className="bg-slate-800 p-4 rounded w-96">
        <h3 className="text-lg">New listing</h3>
        <input name="title" placeholder="Title" required className="w-full mb-2 p-2" />
        <select name="type" className="w-full mb-2 p-2"><option value="training">Training</option><option value="jam">Jam</option><option value="cypher">Cypher</option></select>
        <input name="city" placeholder="City" className="w-full mb-2 p-2" />
        <input name="country" placeholder="Country" name="country" className="w-full mb-2 p-2" />
        <input name="venue" placeholder="Venue" className="w-full mb-2 p-2" />
        <input name="datetime" type="datetime-local" className="w-full mb-2 p-2" />
        <input name="contact" placeholder="Contact" className="w-full mb-2 p-2" />
        <input type="file" name="photos" multiple className="mb-2" />
        <div className="text-right"><button type="submit" className="btn">Save</button> <button type="button" onClick={onClose} className="btn">Cancel</button></div>
      </form>
    </div>
  )
}
