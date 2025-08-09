import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Example from './example'

function App() {
    let [item, setItem]=useState('History')

function AystyrFunction() {
   setItem('Math')
}
 return (
  <>
 <h1>{item}</h1>
 <button onClick={AystyrFunction}>Пән тілін ауыстырыңыз</button>
  </>
 
 )
}

export default App
