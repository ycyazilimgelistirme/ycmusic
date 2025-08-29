import { useState } from 'react'
import axios from 'axios'
import Head from 'next/head'
import { useToasts } from '../components/Toasts'
const API = process.env.NEXT_PUBLIC_API_BASE || ''

export default function Login(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const { push } = useToasts()

  async function submit(e){
    e.preventDefault()
    try{
      const {data} = await axios.post(`${API}/api/auth/login`, {username, password})
      if(data.ok){ localStorage.setItem('token', data.token); push('Giriş başarılı'); location.href='/' }
      else push(data.error||'Giriş başarısız')
    }catch(err){ push(err?.response?.data?.error || err.message) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Head><title>Giriş • Yc Music Pro</title></Head>
      <form onSubmit={submit} className="w-full max-w-md glass rounded-3xl p-6 space-y-3">
        <h1 className="text-2xl font-black">Giriş</h1>
        <input className="w-full p-3 rounded-2xl glass" placeholder="Kullanıcı adı veya e-posta" value={username} onChange={e=>setUsername(e.target.value)} />
        <input type="password" className="w-full p-3 rounded-2xl glass" placeholder="Şifre" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-brand-500 to-indigo-500">Giriş Yap</button>
      </form>
    </div>
  )
}
