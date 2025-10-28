import React from 'react'
import CatalogItem from './CatalogItem';
import type { Produto } from './CatalogItem';

const Catalog = () => {


    const produtos: Produto[] = [
        {
    id: 1,
    nome: "Guitarra Fender Stratocaster",

    preco: 8500.00,
    imagemUrl: "https://images.pexels.com/photos/164936/pexels-photo-164936.jpeg",
    descricao: "Guitarra elétrica icônica com três captadores single-coil e braço confortável.",

  },
  {
    id: 2,
    nome: "Bateria Acústica Pearl Export",

    preco: 7200.00,
    imagemUrl: "https://images.pexels.com/photos/995301/pexels-photo-995301.jpeg",
    descricao: "Kit de bateria completo com pedal de bumbo e pratos inclusos.",

  },
  {
    id: 3,
    nome: "Teclado Yamaha PSR-E373",

    preco: 3200.00,
    imagemUrl: "https://images.pexels.com/photos/164670/pexels-photo-164670.jpeg",
    descricao: "Teclado portátil com 622 timbres e sensibilidade ao toque.",
  },
  {
    id: 4,
    nome: "Violão Clássico Yamaha C40",

    preco: 950.00,
    imagemUrl: "https://images.pexels.com/photos/2101187/pexels-photo-2101187.jpeg",
    descricao: "Violão clássico com cordas de nylon ideal para iniciantes e intermediários.",

  },
  {
    id: 5,
    nome: "Microfone Shure SM58",

    preco: 890.00,
    imagemUrl: "https://images.pexels.com/photos/164829/pexels-photo-164829.jpeg",
    descricao: "Microfone dinâmico padrão da indústria para voz em palcos e estúdios.",

  },
  {
    id: 6,
    nome: "Baixo Elétrico Ibanez GSR200",
    preco: 2800.00,
    imagemUrl: "https://images.pexels.com/photos/844928/pexels-photo-844928.jpeg",
    descricao: "Baixo de 4 cordas com timbre poderoso e braço confortável.",
  },
  {
    id: 7,
    nome: "Violino Stradivari Student",
    
    preco: 1500.00,
    imagemUrl: "https://images.pexels.com/photos/210854/pexels-photo-210854.jpeg",
    descricao: "Violino para estudantes, com estojo e arco inclusos.",
  },
  {
    id: 8,
    nome: "Pandeiro Contemporânea",
    
    preco: 250.00,
    imagemUrl: "https://images.pexels.com/photos/164969/pexels-photo-164969.jpeg",
    descricao: "Pandeiro profissional com platinelas de aço inox.",
  }
    ];

    return (
        <div className='catalog-div'>
            <ul>
                {
                    produtos.map((item) => (
                        <CatalogItem id={item.id} nome={item.nome} descricao={item.descricao} preco={item.preco}
                        imagemUrl={item.imagemUrl} key={item.id}  />
                    ))
                }
            </ul>
        </div>
    )
}

export default Catalog
