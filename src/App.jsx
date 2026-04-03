import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState("#4F518C")

  return (
    <div className='w-full h-screen duratiom-200' style={{backgroundColor:color}}>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap gap-3 justify-center shadow-lg bg-white px-4 py-3 rounded-xl'>
          <button onClick={()=>setColor("#907AD6")} className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"#907AD6"}}>LAVENDER</button>
          <button onClick={()=>setColor("#DABFFF")} className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"#DABFFF"}}>MAUVE</button>
          <button onClick={()=>setColor("pink")} className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"pink"}}>PINK</button>
          
          <button onClick={()=>setColor("coral")} className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"coral"}}>CORAL</button>
        </div>
      </div>
    </div>
  )
}

export default App
