import { useState } from 'react'
import axios from 'axios'
import Head from 'next/head'
import { useToasts } from '../components/Toasts'
const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function Register(){
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { push } = useToasts()

  async function submit(e){
    e.preventDefault()
    try{
      const {data} = await axios.post(`${API}/api/auth/register`, {username, email, password})
      if(data.ok){ localStorage.setItem('token', data.token); push('Kayıt başarılı'); location.href='/' }
      else push(data.error||'Kayıt başarısız')
    }catch(err){ push(err?.response?.data?.error || err.message) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Head><title>Kayıt • Yc Music Pro</title></Head>
      <form onSubmit={submit} className="w-full max-w-md glass rounded-3xl p-6 space-y-3">
        <h1 className="text-2xl font-black">Kayıt</h1>
        <input className="w-full p-3 rounded-2xl glass" placeholder="Kullanıcı adı" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="w-full p-3 rounded-2xl glass" placeholder="E-posta" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full p-3 rounded-2xl glass" placeholder="Şifre" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-brand-500 to-indigo-500">Kayıt Ol</button>
      </form>
    </div>
  )
}
