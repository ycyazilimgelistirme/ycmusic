import { useState } from 'react'
import axios from 'axios'
import Nav from '../components/Nav'
import TrackCard from '../components/TrackCard'
import Trending from '../components/Trending'

const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function Home({theme,setTheme, queue, setQueue, current, setCurrent}){
  const [q, setQ] = useState('')
  const [tracks, setTracks] = useState([])

  async function search(e){
    e && e.preventDefault()
    if(!q) return
    const {data} = await axios.get(`${API}/api/search?q=${encodeURIComponent(q)}`)
    if(data.ok) setTracks(data.tracks)
  }

  function playNow(t){
    setCurrent(t)
    setQueue([t, ...tracks.filter(x=>x.id!==t.id)])
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <Nav theme={theme} setTheme={setTheme} />
      <form onSubmit={search} className="flex gap-3 mb-6">
        <input className="flex-1 p-3 rounded-2xl glass" value={q} onChange={e=>setQ(e.target.value)} placeholder="Şarkı, sanatçı ara..." />
        <button className="px-4 py-2 rounded-2xl bg-gradient-to-r from-brand-500 to-indigo-500">Ara</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-3">
          {tracks.map(t => <TrackCard key={t.id} track={t} onPlay={()=>playNow(t)} />)}
        </div>
        <div>
          <Trending />
        </div>
      </div>
    </div>
  )
}
