import React, { useState } from 'react'
import "../styles/components/TemplateExpression.css";

const TemplateExpression = () => {


    const [name, setName] = useState("Roberto");
    let newName = '';

    const HandleChangeNameText = (event: any) => {
        if (event.target.value.length > 0) {
            newName = event.target.value;
        }
    }

    const HandleChangeName = (event: any) => {

        setName(newName);
        console.log("Mudou o nome");

    }


    return (
        <>
            <h2>Olá {name}</h2>
            <div className='templateexpression-div'>

                <input id='newname-templateexpression' onChange={HandleChangeNameText} type="text"></input>
                <button onClick={HandleChangeName} >Mudar o nome</button>
            </div>
        </>
    )
}

export default TemplateExpression
