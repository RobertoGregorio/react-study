import { useState } from 'react'
import './App.css'
import SecretWordMainPage from './components/SecretWordMainPage';

function App() {

  const [startGame, setStartGame] = useState(false);

  return (
    <>
      {!startGame && (
        <>
          <h1>Secret word</h1>
          <p>Clique no botão abaixo para começar o jogo</p>
          <button onClick={() => { setStartGame(true) }}>COMEÇAR JOGO</button>
        </>
      )}
      {startGame && (
       <>
          <SecretWordMainPage/>
        </>
      )}
   </>
  )
}

export default App
