import React from 'react'
import '../styles/CatalogItem.css';

export type Produto = {
        id: number;
        nome: string;
        descricao: string;
        preco: number;
        imagemUrl: string;
    };

const CatalogItem = ({ id, nome, descricao, preco, imagemUrl } : Produto) => {
    return (
        <>
        <li key={id} className='catalogitem'>
            <p>{nome}</p>
            <img src={imagemUrl} alt="" width="300px" height="300px" />
            <p>Valor: {preco}</p>
            <p>Descrição: {descricao}</p>
        </li>
        </>
    )
}

export default CatalogItem;

