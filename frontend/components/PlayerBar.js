import { useEffect, useRef, useState } from 'react'
const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function PlayerBar({ current, setCurrent, queue, setQueue }){
  const audioRef = useRef()
  const [shuffle, setShuffle] = useState(false)
  const [loop, setLoop] = useState('none') // none | one | all
  const [volume, setVolume] = useState(0.8)

  useEffect(()=>{
    if(current && audioRef.current){
      audioRef.current.src = `${API}/api/track/stream/${current.id}`
      audioRef.current.play().catch(()=>{})
    }
  },[current])

  function onEnded(){
    if(loop === 'one'){ audioRef.current.currentTime = 0; audioRef.current.play(); return }
    let nextIndex = queue.findIndex(x=>x.id===current?.id) + 1
    if(shuffle){ nextIndex = Math.floor(Math.random()*queue.length) }
    if(nextIndex >= queue.length){
      if(loop === 'all'){ nextIndex = 0 }
      else return
    }
    setCurrent(queue[nextIndex])
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 glass rounded-2xl p-3 flex items-center gap-3">
      <audio ref={audioRef} onEnded={onEnded} style={{flex:1}} controls />
      <div className="flex items-center gap-2">
        <label className="text-xs">Vol</label>
        <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e)=>{ setVolume(e.target.value); if(audioRef.current) audioRef.current.volume = e.target.value }} />
        <button onClick={()=>setShuffle(s=>!s)} className="px-2 py-1 rounded-2xl glass text-xs">{shuffle?'Shuffle On':'Shuffle'}</button>
        <button onClick={()=>setLoop(l=> l==='none'?'one':(l==='one'?'all':'none'))} className="px-2 py-1 rounded-2xl glass text-xs">Loop: {loop}</button>
      </div>
    </div>
  )
}
