import { useState } from 'react'


const ListRender = () => {

    const [list, setList] = useState([{
        Name: "Matheus",
        Id: 0
    }, {
        Name: "Roberto",
        Id: 2
    }, {
        Name: "Sean",
        Id: 1
    }])

    const deleteListItem = () => {
        const randomId = Math.floor(Math.random() * 4);
        console.log(randomId)

        setList((prev) => {
            return prev.filter((user) => user.Id != randomId)
        })
    }

    // renderização de listas
    return (
        <div>
            <ul>
                {
                    list.map((item) => (<li key={item.Id}>{item.Name}</li>))
                }
            </ul>

            <button onClick={deleteListItem}>Deletar item da lista</button>
        </div>
    )
}

export default ListRender
