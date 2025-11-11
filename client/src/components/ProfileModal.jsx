import React from 'react'
export default function ProfileModal({open,onClose}){
  if(!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="bg-slate-800 p-4 rounded w-96">
        <h3 className="text-lg">Profile (local)</h3>
        <p>Profile support is local-first. Connect OAuth via the server to sign-in.</p>
        <div className="mt-4 text-right"><button onClick={onClose} className="btn">Close</button></div>
      </div>
    </div>
  )
}
