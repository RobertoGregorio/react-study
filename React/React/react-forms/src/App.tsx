import { useState } from 'react'
import './App.css'
import MyForm from './components/MyForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App'>
      <h2>Forms</h2>
      <MyForm user={{name:"jose", email:"jose@gmail.com", bio: "lorem", role: "editor"}}/> 
 
    </div>
  )
}

export default App
