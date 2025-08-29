import { useEffect, useState } from 'react'
import axios from 'axios'

const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function PlaylistPanel({ initialPlaylists }){
  const [playlists, setPlaylists] = useState(initialPlaylists||[])
  const [title, setTitle] = useState('')

  async function create(){
    const token = localStorage.getItem('token')
    const {data} = await axios.post(`${API}/api/playlist`, {title}, { headers:{Authorization:`Bearer ${token}`} })
    if(data.ok){
      setPlaylists([{id:data.playlist.id,title,items:[]}, ...playlists]); setTitle('')
    }
  }

  function onDragStart(e, pid, index){
    e.dataTransfer.setData('text/plain', JSON.stringify({pid,index}))
  }
  function onDrop(e, pid){
    const data = JSON.parse(e.dataTransfer.getData('text/plain')||'{}')
    if(!data || data.pid !== pid) return
    const from = data.index
    const to = Number(e.currentTarget.dataset.index)
    const pl = playlists.find(p=>p.id===pid)
    if(!pl) return
    const items = [...(pl.items||[])]
    const [moved] = items.splice(from,1)
    items.splice(to,0,moved)
    save(pid, {items})
  }

  async function save(pid, patch){
    const token = localStorage.getItem('token')
    const {data} = await axios.put(`${API}/api/playlist/${pid}`, patch, { headers:{Authorization:`Bearer ${token}`} })
    if(data.ok){
      setPlaylists(pls => pls.map(p => p.id===pid ? {...p, ...patch} : p))
    }
  }

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input className="flex-1 p-2 rounded-2xl glass" placeholder="Yeni playlist başlığı" value={title} onChange={e=>setTitle(e.target.value)} />
        <button onClick={create} className="px-3 py-2 rounded-2xl glass">Oluştur</button>
      </div>
      <div className="space-y-4">
        {playlists.map(pl => (
          <div key={pl.id} className="card">
            <div className="flex items-center justify-between mb-2">
              <div className="font-semibold">{pl.title}</div>
              <label className="text-xs flex items-center gap-2">
                Public
                <input type="checkbox" defaultChecked={pl.is_public} onChange={(e)=>save(pl.id, {is_public:e.target.checked})} />
              </label>
            </div>
            <div className="space-y-2">
              {(pl.items||[]).map((it, idx) => (
                <div key={it.id} className="glass p-2 rounded" draggable onDragStart={(e)=>onDragStart(e, pl.id, idx)} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>onDrop(e, pl.id)} data-index={idx}>
                  {it.title} — <span className="text-gray-300 text-sm">{it.artist}</span>
                </div>
              ))}
              {(!pl.items || pl.items.length===0) && <div className="text-sm text-gray-400">Henüz parça yok. Aramadan sürükleyip ekleyebilirsiniz (örnek).</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
