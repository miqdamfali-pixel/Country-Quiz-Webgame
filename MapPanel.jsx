import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, GeoJSON } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

export default function MapPanel({ country }){
  const center = country ? country.latlng : [20, 0]
  const zoom = country ? 5 : 2
  const [geo, setGeo] = React.useState(null)

  useEffect(()=>{
    async function loadGeo(){
      try{
        const r = await fetch('/countries.geojson')
        if(!r.ok) return
        const j = await r.json()
        setGeo(j)
      }catch(e){
      }
    }
    loadGeo()
  }, [])

  const countryGeo = React.useMemo(()=>{
    if(!geo || !country) return null
    const f = geo.features.find(ft=>{
      const props = ft.properties || {}
      return [props.ISO_A3, props.iso_a3, props.cca3, props.ADM0_A3, props.name, props.NAME]?.some(v=>v && v.toString().toLowerCase().includes(country.cca3.toLowerCase()))
    })
    if(!f){
      return geo.features.find(ft=>{
        const name = (ft.properties && (ft.properties.NAME || ft.properties.name)) || ''
        return name.toString().toLowerCase().includes(country.name.common.toLowerCase())
      })
    }
    return f
  }, [geo, country])

  return (
    <div className="h-full">
      <MapContainer center={center} zoom={zoom} style={{ height: '70%', width: '100%' }} key={country ? country.cca3 : 'map-default'}>
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {country && <Marker position={country.latlng}>
          <Popup>{country.name.common} — {country.capital && country.capital[0]}</Popup>
        </Marker>}
        {countryGeo && (
          <GeoJSON data={countryGeo} style={()=>({ color: '#2b6cb0', weight: 2, fillOpacity: 0.1 })} />
        )}
      </MapContainer>
    </div>
  )
}
