import React, { useState } from 'react'
import '../styles/Form.css';

const Form = () => {

    const [letterAttempts, setletterAttempts] = useState([]);

    return (
        <div>
            <form className='playarea-div'>
                <input type='text'  maxLength={1}></input>
                <button>JOGAR</button>
                <p>Letras já utilizadas: {
                    letterAttempts.map((letter) =>
                    (
                        <span>{letter}</span>
                    ))
                }</p>
            </form>
        </div>
    )
}

export default Form
