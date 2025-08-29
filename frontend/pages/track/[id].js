import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import axios from 'axios'
import TrackCard from '../../components/TrackCard'
import Comments from '../../components/Comments'

const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function TrackPage({ current, setCurrent, queue, setQueue }){
  const router = useRouter()
  const { id } = router.query
  const [detail, setDetail] = useState(null)

  useEffect(()=>{
    if(!id) return
    axios.get(`${API}/api/track/${id}`).then(({data}) => {
      if(data.ok){ setDetail(data); }
    })
  },[id])

  if(!detail) return <div className="p-6">Yükleniyor...</div>

  const t = detail.track
  function playNow(){
    const item = { id: t.id, title: t.title, artist: t.artists, thumbnails: t.thumbnails }
    setCurrent(item)
    setQueue([item, ...(detail.similar||[])])
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex gap-4">
        <img className="rounded-2xl" src={t?.thumbnails?.slice(-1)[0]?.url} width={200} height={200}/>
        <div>
          <h1 className="text-2xl font-bold">{t.title}</h1>
          <p className="text-sm text-gray-300">{t.artists}</p>
          <div className="mt-4 flex gap-3">
            <button onClick={playNow} className="px-4 py-2 rounded-2xl bg-gradient-to-r from-brand-500 to-indigo-500">Çal</button>
          </div>
          <div className="mt-4 text-sm text-gray-300 space-y-1">
            <div>Yayın: {t.publishDate || '-'}</div>
            <div>Görüntülenme: {t.viewCount || '-'}</div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Benzer Şarkılar</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(detail.similar||[]).map(s => <TrackCard key={s.id} track={s} onPlay={()=>{ setCurrent(s); setQueue([s, ...detail.similar.filter(x=>x.id!==s.id)]) }} />)}
        </div>
      </div>

      <Comments trackId={id} />
    </div>
  )
}
