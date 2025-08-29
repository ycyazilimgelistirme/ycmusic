import Link from 'next/link'

export default function Nav({theme, setTheme}){
  return (
    <nav className="flex items-center justify-between py-6">
      <Link href="/"><div className="text-2xl font-black cursor-pointer">Yc Music Pro</div></Link>
      <div className="flex items-center gap-3">
        <Link href="/login"><span className="px-3 py-2 rounded-2xl glass cursor-pointer">Giriş</span></Link>
        <Link href="/register"><span className="px-3 py-2 rounded-2xl glass cursor-pointer">Kayıt</span></Link>
        <button onClick={()=>setTheme(theme==='dark'?'light':'dark')} className="px-3 py-2 rounded-2xl glass">Tema</button>
      </div>
    </nav>
  )
}
