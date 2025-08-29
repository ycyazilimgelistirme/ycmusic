import { createContext, useContext, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Ctx = createContext(null)
export function ToastsProvider({children}){
  const [toasts, setToasts] = useState([])
  function push(text){ 
    const id = Math.random().toString(36).slice(2)
    setToasts(ts => [...ts, {id, text}])
    setTimeout(()=>setToasts(ts=>ts.filter(t=>t.id!==id)), 2500)
  }
  return <Ctx.Provider value={{push}}>
    {children}
    <div className="fixed top-4 right-4 space-y-2 z-50">
      <AnimatePresence>
        {toasts.map(t => <motion.div key={t.id} initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="glass rounded-2xl px-4 py-2">{t.text}</motion.div>)}
      </AnimatePresence>
    </div>
  </Ctx.Provider>
}
export function useToasts(){ return useContext(Ctx) }
