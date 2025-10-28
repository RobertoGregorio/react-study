import { useState } from "react";
import "../styles/LoginForm.css";

type Props = {
    singInFunction: () => void;
};

const LoginForm = ({ singInFunction }: Props) => {

    const [emailInput, setEmail] = useState("");
    const [passwordInput, setPassword] = useState("");


    const email = "contato@gmail.com";
    const password = "123456";


    const HandlerLoginInputChange = (event: any) => {

        if (event.target.value.length > 0)
            setEmail(event.target.value);
    }

    const HandlerPasswordInputChange = (event: any) => {
        if (event.target.value.length > 0)
            setPassword(event.target.value);
    }

    const HandleLogin = () => {

        console.log('Tetantiva de login');

        var userIsLogged = emailInput == email && password == passwordInput;
        console.log(userIsLogged);
        singInFunction();
       
            
    }

    return (
        <div className="login-form">
            <h1>Login</h1>
            <label>Seu email</label>
            <input type="email" onChange={HandlerLoginInputChange} placeholder='contato@gmail.com' />
            <label>Sua senha</label>
            <input type="password" onChange={HandlerPasswordInputChange} placeholder='123456' />
            <button onClick={HandleLogin}>Entrar</button>
        </div>
    )
}


export default LoginForm;
