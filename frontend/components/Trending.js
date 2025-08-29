import { useEffect, useState } from 'react'
import axios from 'axios'

const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function Trending(){
  const [items, setItems] = useState([])
  useEffect(()=>{
    axios.get(`${API}/api/trending?region=US`).then(({data})=>{
      if(data.ok){
        const tops = (data.trending?.songs?.results || []).slice(0,5) || []
        setItems(tops.map(r => ({
          id: r.videoId,
          title: r.title,
          artist: (r.artists||[])[0]?.name,
          thumbnails: r.thumbnails
        })))
      }
    }).catch(()=>{})
  },[])
  return (
    <div className="card">
      <h3 className="font-semibold mb-2">Trending</h3>
      <div className="space-y-2">
        {items.map(i => <div key={i.id} className="flex items-center gap-3">
          <img src={i.thumbnails?.slice(-1)[0]?.url} width={40} height={40} className="rounded"/>
          <div className="text-sm">
            <div className="font-medium line-clamp-1">{i.title}</div>
            <div className="text-gray-300 line-clamp-1">{i.artist}</div>
          </div>
        </div>)}
      </div>
    </div>
  )
}
