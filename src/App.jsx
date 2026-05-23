// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import ProductCard from './components/ProductCard'
import './App.css'

function App() {

  return (
    <>
      <ProductCard name="laptop" price="100,000" image="https://picsum.photos/id/1/200/300"></ProductCard>
      <ProductCard name="phone" price="90,000" image="https://picsum.photos/id/2/200/300"></ProductCard>
      <ProductCard name="watch" price="5,000" image="https://picsum.photos/id/3/200/300"></ProductCard>
    </>
  )
}

export default App
