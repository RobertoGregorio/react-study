import React from 'react'

type Car = {
  Km: string;
  Age: number;
  Brand: string;
};

const DestructuringProps = ({Km  , Age, Brand} : Car) => {
  return (
    <div>
      <p>Carro</p>
      <ul>
        <li>Km: {Km}</li>
        <li>Ano: {Age}</li>
        <li>Marca: {Brand}</li>
      </ul>
    </div>
  )
}

export default DestructuringProps
