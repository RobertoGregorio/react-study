import { useState } from 'react'
import pexelimage1 from '../assets/pexels-dirk-pothen-2149332904-32801962.jpg'
import pexelimage2 from '../assets/pexels-simone-franzinelli-545340918-32818488.jpg'


const FirstImage = () => {

    const [image, setImage] = useState(pexelimage1);


    const AlterImage = () => {

        if (image === pexelimage1)
            setImage(pexelimage2);
        if (image == pexelimage2)
            setImage(pexelimage1);
    }


    return (
        <div>
            <p>Avançando em REACT</p>
            <div>
                <button onClick={AlterImage}>Alternar imagem</button>
                <img src={image} alt="sala de estar" />
            </div>
        </div>
    )
}

export default FirstImage
