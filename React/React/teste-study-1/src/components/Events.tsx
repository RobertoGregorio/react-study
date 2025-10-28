import React from 'react'

const Event1 = () =>{
    console.log('Disparou o evento de numero 1');
}

const Event2 = () =>{
    console.log('Disparou o evento de numero 2');
}
const Event3 = () =>{
    console.log('Disparou o evento de numero 3');
}

const Events = () => {
  return (
    <>
     <div>
      <button onClick={Event1}>Evento 1</button>
      <button onClick={Event2}>Evento 2</button>
      <button onClick={Event3}>Evento 3</button>
    </div>
    </>
   
  )
}

export default Events
