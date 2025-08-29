import '../styles/globals.css'
import { useState, useEffect } from 'react'
import Head from 'next/head'
import PlayerBar from '../components/PlayerBar'
import { ToastsProvider } from '../components/Toasts'

export default function App({ Component, pageProps }){
  const [theme, setTheme] = useState('dark')
  const [queue, setQueue] = useState([])
  const [current, setCurrent] = useState(null)

  useEffect(()=>{
    if(theme==='dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  },[theme])

  return (
    <ToastsProvider>
      <Head>
        <title>Yc Music Pro</title>
        <meta name="description" content="Render-ready YouTube music web player with proxy streaming" />
      </Head>
      <div className="min-h-screen gradient-bg text-white">
        <Component {...pageProps} theme={theme} setTheme={setTheme} queue={queue} setQueue={setQueue} current={current} setCurrent={setCurrent} />
        <PlayerBar current={current} setCurrent={setCurrent} queue={queue} setQueue={setQueue} />
      </div>
    </ToastsProvider>
  )
}
