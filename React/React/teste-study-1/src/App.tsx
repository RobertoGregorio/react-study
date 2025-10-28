import Navbar from './components/Navbar'
import TemplateExpression from './components/TemplateExpression'
import Events from './components/Events'

import './App.css'
import FirstImage from './components/FirstImage'
import ListRender from './components/ListRender'
import ListRender2 from './components/ListRender2'
import ConditionalRender from './components/ConditionalRender'
import LoginConditionalRender from './components/LoginConditionalRender'
import ShowUsernameProps from './components/ShowUsernameProps'
import DestructuringProps from './components/DestructuringProps'
import PropChildren from './components/PropChildren'

function App() {

  return (
    <>
      <Navbar></Navbar>
      <TemplateExpression />
      <Events />
      <FirstImage />
      <ListRender />
      <ListRender2 />
      <ConditionalRender />
      <LoginConditionalRender />
      <ShowUsernameProps name="Roberto" />
      <DestructuringProps Km="12000" Brand="Chevrolet" Age={2025} />
      <PropChildren>
        {/* Utilizando prop children */}
        <p>Utilizando parametros filhos dentro de um componente</p>
      </PropChildren>
    </>
  )
}

export default App
