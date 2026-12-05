import { useState } from 'react'

import './App.css'

import tartletImage from './assets/images/tartlet.jpg'
import potatoPastryImage from './assets/images/potato-pastry.jpg'
import antHillImage from './assets/images/ant-hill.jpg'
import chouxPastryImage from './assets/images/choux-pastry.jpg'
import eclairImage from './assets/images/eclair.jpg'
import tiramisuImage from './assets/images/tiramisu.jpg'

import DessertItem from './components/dessertItem/dessertItem.tsx'
import type { DessertProps } from './types.ts'


interface SelectedDesserts {
  name: string;
  id: string;
}

const DESSERTS: DessertProps[] = [
  { name: 'tartlet', price: 150, image: tartletImage },
  { name: 'potato-pastry', price: 450, image: potatoPastryImage },
  { name: 'ant-hill', price: 330, image: antHillImage },
  { name: 'choux-pastry', price: 490, image: chouxPastryImage },
  { name: 'eclair', price: 120, image: eclairImage },
  { name: 'tiramisu', price: 220, image: tiramisuImage }
];

const App = ()=> {
  const [desserts, setDesserts] = useState<SelectedDesserts[]>([]);

  return (
    <div className="container main-container">
      <div className="order-section"></div>
      <div className="desserts-section">
        <h3>Desserts</h3>
        <div className="desserts-wrap">
          {DESSERTS.map((dessert) => {
            return (
                <DessertItem name={ dessert.name } price={ dessert.price } image={ dessert.image }/>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
