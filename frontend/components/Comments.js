import { useEffect, useState } from 'react'
import axios from 'axios'
import { useToasts } from './Toasts'

const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function Comments({ trackId }){
  const [items, setItems] = useState([])
  const [text, setText] = useState('')
  const [page, setPage] = useState(1)
  const { push } = useToasts()

  async function load(pg=1){
    const {data} = await axios.get(`${API}/api/track/${trackId}/comments?page=${pg}`)
    if(data.ok){
      if(pg===1) setItems(data.comments)
      else setItems(prev => [...prev, ...data.comments])
    }
  }
  useEffect(()=>{ setItems([]); setPage(1); if(trackId) load(1) }, [trackId])

  async function send(){
    const token = localStorage.getItem('token')
    if(!token){ push('Yorum için giriş yapın'); return }
    if(!text.trim()) return
    const {data} = await axios.post(`${API}/api/track/${trackId}/comments`, {text}, { headers:{Authorization:`Bearer ${token}`} })
    if(data.ok){ setText(''); load(1) }
  }

  return (
    <div className="card">
      <h3 className="font-semibold mb-2">Yorumlar</h3>
      <div className="space-y-3 mb-3">
        {items.map(i => <div key={i.id} className="glass p-2 rounded"><span className="text-gray-300 text-xs">{new Date(i.created_at).toLocaleString()}</span><div>{i.text}</div></div>)}
        {items.length===0 && <div className="text-sm text-gray-400">İlk yorumu siz yazın.</div>}
      </div>
      <div className="flex gap-2">
        <input className="flex-1 p-2 rounded-2xl glass" value={text} onChange={e=>setText(e.target.value)} placeholder="Yorum yaz..." />
        <button onClick={send} className="px-3 py-2 rounded-2xl glass">Gönder</button>
      </div>
      <div className="mt-3">
        <button onClick={()=>{ const next=page+1; setPage(next); load(next)}} className="text-sm text-gray-300">Daha fazla yükle</button>
      </div>
    </div>
  )
}
