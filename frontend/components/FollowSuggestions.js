import { useEffect, useState } from 'react'
import axios from 'axios'
import { useToasts } from './Toasts'
const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function FollowSuggestions(){
  const [users, setUsers] = useState([])
  const { push } = useToasts()

  useEffect(()=>{
    const token = localStorage.getItem('token')
    if(!token) return
    axios.get(`${API}/api/social/suggested`, { headers:{Authorization:`Bearer ${token}`} }).then(({data})=>{
      if(data.ok) setUsers(data.users)
    })
  },[])

  async function follow(id){
    const token = localStorage.getItem('token')
    if(!token){ push('Takip için giriş yapın'); return }
    const {data} = await axios.post(`${API}/api/social/follow/${id}`,{}, { headers:{Authorization:`Bearer ${token}`} })
    if(data.ok) push('Takip edildi')
  }

  if(users.length===0) return null

  return (
    <div className="card">
      <h3 className="font-semibold mb-3">Önerilen Kullanıcılar</h3>
      <div className="space-y-2">
        {users.map(u => <div key={u.id} className="flex items-center justify-between glass p-2 rounded">
          <div className="flex items-center gap-2">
            <img src={u.avatar || '/avatar.png'} width={36} height={36} className="rounded-full"/>
            <div className="text-sm">{u.username}</div>
          </div>
          <button onClick={()=>follow(u.id)} className="px-3 py-1 rounded-2xl glass text-xs">Takip et</button>
        </div>)}
      </div>
    </div>
  )
}
