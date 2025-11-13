import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Quiz from './components/Quiz'
import MapPanel from './components/MapPanel'
import ScoreBoard from './components/ScoreBoard'
import Header from './components/Header'

export default function App() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function fetchCountries() {
      try {
        const res = await axios.get('https://restcountries.com/v3.1/all')
        if (cancelled) return
        const filtered = res.data.filter(c => c.capital && c.capital.length && c.latlng && c.latlng.length === 2)
        setCountries(filtered)
        setLoading(false)
      } catch (e) {
        console.error(e)
        setLoading(false)
      }
    }
    fetchCountries()
    return () => { cancelled = true }
  }, [])

  const [current, setCurrent] = useState(null)

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto bg-white rounded-2xl shadow p-6 grid md:grid-cols-2 gap-6">
        <div>
          <Header />
          {loading ? <div>Loading...</div> : (
            <Quiz
              countries={countries}
              onPick={(c) => setCurrent(c)}
            />
          )}
        </div>

        <div className="h-96 rounded overflow-hidden">
          <MapPanel country={current} />
          <div className="mt-2">
            <ScoreBoard />
          </div>
        </div>
      </div>
    </div>
  )
}
