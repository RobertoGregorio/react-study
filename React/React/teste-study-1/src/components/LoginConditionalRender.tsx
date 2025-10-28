import React, { useState } from 'react'

const LoginConditionalRender = () => {

    const login = "sample";
    const password = "sample";

    const [loginInput, setLoginInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");
    const [userIsLogged, setUserIsLogged] = useState(false);

    const HandleLogin = () => {
        console.log(loginInput)
        console.log(passwordInput)

        if (login == loginInput && password == passwordInput)
            setUserIsLogged(true);
        else
            setUserIsLogged(false);
    }

    const handlePasswordInputChange = (event: any) => {
        setPasswordInput(event.target.value);
    }

    const handleLoginInputChange = (event: any) => {
        setLoginInput(event.target.value);
    }

    return (
        <div>
            <input
                type="text"
                placeholder="Login"
                onChange={handleLoginInputChange}
            />
            <input
                type="password"
                placeholder="password"
                onChange={handlePasswordInputChange}
            />
            <button onClick={HandleLogin}>Login </button>
            {userIsLogged ? <p color='green'>Usuário logado!</p> : <p>Usuário não logado!</p>}
        </div>
    )
}

export default LoginConditionalRender
