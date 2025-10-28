import { useState } from 'react'
import './App.css'
import LoginForm from './components/LoginForm'
import Catalog from './components/Catalog'

function App() {
  const [count, setCount] = useState(0)
  const [userIsLogged, setUserIsLogged] = useState(true)
  let userIsLoggedControl = false;

  const SiningUser = () => {
    console.log('logando usuário');
    setUserIsLogged(true);
  }

  return (
    <>
      {
        !userIsLogged ?
          <LoginForm singInFunction={SiningUser} /> :
          <div>
            <Catalog/>
          </div>
      }
    </>
  )
}

export default App;
