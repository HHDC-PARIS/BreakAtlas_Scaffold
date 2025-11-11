import React, {useEffect, useRef} from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export default function MapView({items}){
  const mapRef = useRef();
  useEffect(()=>{
    if(mapRef.current) return;
    mapRef.current = L.map('maproot').setView([54, 15],4);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(mapRef.current);
  },[]);

  useEffect(()=>{
    if(!mapRef.current) return;
    // clear non-tile layers
    mapRef.current.eachLayer(layer=>{ if(layer && layer._url) return; if(layer && layer.remove) layer.remove(); });
    items.forEach(it=>{ if(it.lat && it.lon){ const m=L.marker([it.lat,it.lon]).addTo(mapRef.current); m.bindPopup(`<strong>${it.title}</strong><br/>${it.city}, ${it.country}`); } });
  },[items]);

  return <div id="maproot" style={{height:'100%', width:'100%'}} />
}
