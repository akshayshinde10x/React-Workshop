import { useState } from 'react'
import './App.css'
import Button from './Button.jsx'
import Counter from './Counter.jsx'

function App() {
  const [loggedIn, setLoggedIn] = useState(true)

  return (
    <div>
      <h1>Hello from Tech Amplifiers</h1>

      {loggedIn ? <Button /> : <Counter />}
    </div>
  )
}

export default App
