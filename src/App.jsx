import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1> Count is {count}</h1>
      <div className="card">
        <button className='add' onClick={() => setCount((count) => count + 1)}>
          Add
        </button>
        <button className='minus' onClick={() => setCount((count) => count - 1)}>
          Minus
        </button>
        
      </div>
     
    </>
  )
}

export default App
