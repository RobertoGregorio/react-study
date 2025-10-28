import { useState } from 'react'

const ListRender2 = () => {

    const [produtos, setProduct] = useState([
        { id: 1, nome: 'Teclado Mecânico', preco: 299.90 },
        { id: 2, nome: 'Mouse Gamer', preco: 159.50 },
        { id: 3, nome: 'Monitor 27"', preco: 1299.00 },
        { id: 4, nome: 'Headset USB', preco: 199.99 },
    ]);

    const [produtosPrev, setProductPrev] = useState(produtos);

    const [listFilterText, setText] = useState('');
  
    function handleInputChange(event: { target: { value: any; }; } ) {

    const valor = event.target.value; // pega o texto digitado

    if(valor == ''|| valor == null){
        setProduct(produtosPrev);
        return;
    }

    setText(valor);
    console.log("Usuário digitou:", listFilterText); // ação desejada
    
    setProduct((prev) => {
            return prev.filter((user) => user.nome.includes(listFilterText))
    })
  }


    return (
        <div>
            <h2>Exercitando renderização de listas</h2>
            <input type='text' onChange={handleInputChange} >
            </input><button>Filtrar lista</button>

            <table className="table">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Nome</th>
                        <th scope="col">Preço</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        produtos.map((product) => (
                            <tr key={product.id}>
                                <th>{product.id}</th>
                                <td>{product.nome}</td>
                                <td>{product.preco}</td>
                            </tr>
                        ))
                        
                    }
                </tbody>
            </table>

            <ul>

            </ul>
        </div>
    )
}

export default ListRender2
