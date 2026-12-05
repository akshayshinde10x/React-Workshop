import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Welcome from './components/Welcome'
import Counter from './components/Counter'

function App() {
  const [count, setCount] = useState(0)
  let pname = "Avinash";

  return (
    <>
      <h1>This is {pname}, building first react App</h1>
      <Welcome name={pname}/>
      <Counter />
    </>
  )
}

export default App
