import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Welcome from './components/Welcome'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  const students = ['Deepak', 'Aisha', 'John']

  return (
    <>
      <div>
        
      </div>
      <h1>Student Dashboard</h1>

      {/* Interactive personalized greeting */}
      <div style={{ margin: '1rem 0' }}>
        <label htmlFor="nameInput">Enter your name: </label>
        <input
          id="nameInput"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type a name, e.g. Deepak"
          style={{ marginLeft: 8 }}
        />
        <div style={{ marginTop: 8 }}>
          <Welcome name={name} />
        </div>
      </div>

      {/* Render dynamically for multiple students */}
      <div>
        {students.map((n, i) => (
          <Welcome key={i} name={n} />
        ))}
      </div>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          
        </button>
        <p>
          
        </p>
      </div>
      <p className="read-the-docs">
        
      </p>
    </>
  )
}

export default App
0