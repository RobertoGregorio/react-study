import React, { useState } from 'react'
import '../styles/MyForm.css';

const MyForm = ({user} : any) => {

    const [name, setName] = useState(user ? user.name : '');
    const [email, setEmail] = useState(user ? user.email : '');
    const [bio, setBio] = useState(user ? user.bio : '');
    const [role, setRole] = useState(user ? user.role : '');

    const handleSubmit = (e : any) => {
        e.preventDefault();
        
        var formData = JSON.stringify({
            name,
            email,
            bio,
            role
        });

        console.log(JSON.parse(formData));
        setName('');
        setEmail('');
        setBio('');
        setRole('');
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Nome: </label>
                    <input type="text" value={name} name="name" placeholder="Insira o seu nome" onChange={(e: any) => {
                        setName(e.target.value);
                    }} />
                </div>
                <div>
                    <label htmlFor="email">
                        <span>Email: </span>
                        <input type="email" value={email} name="email" placeholder="Insira o seu email" onChange={(e: any) => {
                            setEmail(e.target.value);
                        }} />
                    </label>
                </div>
                <div>
                    <label>
                        <span>Bio: </span>
                        <textarea name="bio" value={bio} placeholder='Bio' onChange={(e: any) => {
                            setBio(e.target.value)
                        }}></textarea>
                    </label>
                </div>
                <div>
                    <label>
                        <span>Sistema: </span>
                        <select name="role" onChange={(e) => {
                                setRole(e.target.value)
                        }} value={role}>
                            <option value="user">Usuário</option>
                            <option value="editor">Editor</option>
                            <option value="admin">Admin</option>
                        </select>
                    </label>
                </div>
                <div>
                    <input type='submit' value="Enviar" />
                </div>
            </form>
        </div>
    )
}

export default MyForm
