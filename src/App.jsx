import React from 'react'
import ProductCard from './components/ProductCard'
import './App.css'

function App() {
  const products = [
    {
      id: 1,
      name: "EA FC 26",
      price: 3500,
      image: "https://coop-land.ru/uploads/posts/2025-07/thumbs/1752752617_1.jpg"
    },
    {
      id: 2,
      name: "Grand theft Auto 6",
      price: 9999,
      image: "https://i.ytimg.com/vi/EssO_M8dxaA/maxresdefault.jpg"
    },
    {
      id: 3,
      name: "Прайм статус CS2",
      price: 1300,
      image: "https://avatars.mds.yandex.net/i?id=9480f940c6a878a5cebf7da703f411ae433d9899-4507619-images-thumbs&n=13"
    },
    {
      id: 4,
      name: "Battlefield 6",
      price: 5000,
      image: "https://avatars.mds.yandex.net/i?id=9a96e894ef86d098a8c45110fd4ffd9b96fd8f52-10766029-images-thumbs&n=13"
    },
    {
      id: 5,
      name: "Spider-Man 2",
      price: 3000,
      image: "https://newcdn.igromania.ru/collections/5a8511d8-97c2-440e-ba74-0d50815d085d.webp"
    },
    {
      id: 6,
      name: "Forza Horizon 5",
      price: 4599,
      image: "https://avatars.mds.yandex.net/i?id=f88322997f5e4a4cabc5c65388d1264fe7a38e27-16874194-images-thumbs&n=13"
    }
  ]

  return (
    <div className="App">
      <header className="app-header">
        <h1>ZADROT - магазин игр</h1>
        <p>Топовые игры по лучшему прайсу</p>
      </header>
      
      <main className="app-main">
        <div className="products-container">
          {products.map(product => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </main>
      
      <footer className="app-footer">
        <p>© 2025 ZADROT. Все права защищены.</p>
      </footer>
    </div>
  )
}

export default App