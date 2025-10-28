import React, { useState } from 'react'
import Form from './Form';
import SecretWordInput from './SecretWordInput';

const SecretWordMainPage = () => {
    const [score, setScore] = useState(0);
    const [attempts, setAttempts] = useState(3);

    return (
        <>
            <p>Pontuação: {score}</p>
            <h1>Adivinhe a palavra:</h1>
            <h2>Dica sobre a palavra :</h2>
            <SecretWordInput></SecretWordInput>
            <p>Você ainda tem {attempts} tentativa(s).</p>
            <Form/>
        </>
    )
}

export default SecretWordMainPage