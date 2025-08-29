import Link from 'next/link'

export default function TrackCard({track, onPlay}){
  const img = track?.thumbnails?.slice(-1)[0]?.url || '/placeholder-544.png'
  return (
    <div className="card flex items-center gap-4 hover:scale-[1.01] transition-transform">
      <img src={img} width={64} height={64} className="rounded-xl" loading="lazy" />
      <div className="flex-1">
        <div className="font-semibold line-clamp-1">{track.title}</div>
        <div className="text-sm text-gray-300 line-clamp-1">{track.artist}</div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onPlay} className="px-3 py-2 rounded-2xl glass">Çal</button>
        <Link href={`/track/${track.id}`}><span className="px-3 py-2 rounded-2xl glass cursor-pointer">Detay</span></Link>
      </div>
    </div>
  )
}
