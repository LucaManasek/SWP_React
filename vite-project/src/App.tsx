import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Gif from './components/Gif'
import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
    </>
  )
}

export default App
