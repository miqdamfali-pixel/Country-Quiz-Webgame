import React, { useEffect, useMemo, useState, useRef } from 'react'
import levenshtein from '../utils/levenshtein'
import { motion } from 'framer-motion'

const ROUNDS = 20
const DEFAULT_TIME = 20 // seconds per question

export default function Quiz({ countries, onPick }){
  const [current, setCurrent] = useState(null)
  const [answer, setAnswer] = useState('')
  const [modeCountry, setModeCountry] = useState(false) // false => capital
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [result, setResult] = useState(null)
  const [timed, setTimed] = useState(true)
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME)
  const timerRef = useRef(null)

  const pickRandom = () => {
    const idx = Math.floor(Math.random() * countries.length)
    const c = countries[idx]
    setCurrent(c)
    onPick && onPick(c)
    setAnswer('')
    setResult(null)
    setTimeLeft(DEFAULT_TIME)
  }

  useEffect(()=>{
    if(countries.length) pickRandom()
    // eslint-disable-next-line
  }, [countries])

  // timer effect
  useEffect(()=>{
    if(!timed || result !== null) return
    timerRef.current && clearInterval(timerRef.current)
    timerRef.current = setInterval(()=>{
      setTimeLeft(t => {
        if(t <= 1){
          clearInterval(timerRef.current)
          // auto-check as wrong when timer hits 0
          handleCheck()
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
    // eslint-disable-next-line
  }, [current, timed, result])

  const handleCheck = (e) => {
    e && e.preventDefault()
    if(!current) return
    const target = modeCountry ? current.name.common : current.capital[0]
    const a = answer.trim().toLowerCase()
    const t = target.trim().toLowerCase()
    const dist = levenshtein(a, t)
    const tolerance = Math.max(1, Math.floor(t.length * 0.25))
    const ok = (a === t) || (dist <= tolerance && a.length >= Math.max(2, Math.floor(t.length*0.5)))
    setResult(ok)
    setRound(r=>r+1)
    if(ok) setScore(s=>s+1)
    // stop timer
    timerRef.current && clearInterval(timerRef.current)
  }

  const next = () => {
    if(round >= ROUNDS){
      setRound(0); setScore(0)
    }
    pickRandom()
  }

  const hint = useMemo(()=>{
    if(!current) return ''
    const cap = current.capital[0] || ''
    return `${cap[0]}${'_'.repeat(Math.max(0, cap.length-1))} (${cap.length} letters)`
  }, [current])

  return (
    <div>
      <div className="mb-3 text-sm text-slate-600">Round {round} / {ROUNDS} — Score {score}</div>
      {current && (
        <div className="space-y-3">
          <div className="p-3 border rounded">
            <h2 className="font-semibold">Country: {current.name.common}</h2>
            <div className="text-xs text-slate-500">Region: {current.region} • Pop: {current.population.toLocaleString()}</div>
          </div>

          <form onSubmit={handleCheck} className="flex flex-col gap-2">
            <label className="text-sm">Type the {modeCountry? 'country name' : 'capital'}</label>
            <input value={answer} onChange={e=>setAnswer(e.target.value)} className="p-2 border rounded" autoComplete="off" />
            <div className="flex gap-2 items-center">
              <button className="px-4 py-2 rounded bg-blue-600 text-white">Check</button>
              <button type="button" onClick={()=>setModeCountry(m=>!m)} className="px-3 py-2 border rounded">Toggle</button>
              <button type="button" onClick={()=>setAnswer('')} className="px-3 py-2 border rounded">Clear</button>
              <label className="ml-auto flex items-center gap-2 text-sm"><input type="checkbox" checked={timed} onChange={()=>{ setTimed(t=>!t); setTimeLeft(DEFAULT_TIME); }} /> Timed</label>
            </div>
          </form>

          {/* Timer UI */}
          {timed && (
            <div className="mt-2">
              <div className="text-sm text-slate-600 mb-1">Time left: {timeLeft}s</div>
              <div className="w-full bg-slate-200 rounded h-3 overflow-hidden">
                <div style={{ width: `${(timeLeft/DEFAULT_TIME)*100}%` }} className="h-full bg-emerald-500 transition-all duration-300" />
              </div>
            </div>
          )}

          <div className="text-sm text-slate-500">Hint: {hint}</div>

          {result !== null && (
            <div className={`p-3 rounded ${result? 'bg-green-50' : 'bg-red-50'}`}>
              <div className="font-semibold">{result? 'Correct! 🎉' : 'Not quite'}</div>
              {!result && <div className="text-sm">Correct: {modeCountry ? current.name.common : current.capital[0]}</div>}
              <div className="mt-2 flex gap-2">
                <button onClick={next} className="px-4 py-2 rounded bg-indigo-600 text-white">Next</button>
                <button onClick={()=>{ setResult(null); setAnswer(''); setTimeLeft(DEFAULT_TIME); }} className="px-3 py-2 border rounded">Try again</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
