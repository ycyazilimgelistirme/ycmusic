import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import axios from 'axios'
import PlaylistPanel from '../../components/PlaylistPanel'
import FollowSuggestions from '../../components/FollowSuggestions'

const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function Profile(){
  const router = useRouter()
  const { id } = router.query
  const [profile, setProfile] = useState(null)
  useEffect(()=>{
    if(!id) return
    axios.get(`${API}/api/profile/${id}`).then(({data})=>{ if(data.ok) setProfile(data) })
  },[id])

  if(!profile) return <div className="p-6">Yükleniyor...</div>

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="card flex items-center gap-4">
          <img src={profile.profile.avatar || '/avatar.png'} width={80} height={80} className="rounded-full"/>
          <div>
            <div className="text-xl font-bold">{profile.profile.username}</div>
            <div className="text-gray-300 text-sm">{profile.profile.bio || 'Biyografi yok'}</div>
          </div>
        </div>
        <div className="mt-6 card">
          <h3 className="font-semibold mb-3">Playlistler</h3>
          <PlaylistPanel initialPlaylists={profile.playlists} />
        </div>
      </div>
      <div className="space-y-6">
        <FollowSuggestions />
      </div>
    </div>
  )
}
