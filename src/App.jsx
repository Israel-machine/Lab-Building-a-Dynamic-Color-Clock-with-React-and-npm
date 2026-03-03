import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { format } from 'date-fns'

function App() {
  const [count, setCount] = useState(0)
  const today = new Date();

  return (
    <>
      <p id="dateLabel" class="label">Date:</p>
      <p id="date" class="display">{format(today,'MMMM dd, yyyy')}</p>
      <p id="timeLabel" class="label">Time:</p>
      <p id="time" class="display">{format(today,'hh:mm a')}</p>
    </>
  )
}

export default App
