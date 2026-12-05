import { useState } from 'react'

import './App.css'

import tartletImage from './assets/images/tartlet.jpg'
import potatoPastryImage from './assets/images/potato-pastry.jpg'
import antHillImage from './assets/images/ant-hill.jpg'
import chouxPastryImage from './assets/images/choux-pastry.jpg'
import eclairImage from './assets/images/eclair.jpg'
import tiramisuImage from './assets/images/tiramisu.jpg'

import DessertItem from './components/dessertItem/dessertItem.tsx'
import OrderSection from './components/orderSection/orderSection.tsx'

import type { OrderItem } from './types.ts';
import type { DessertProps } from './types.ts'


const DESSERTS: DessertProps[] = [
  { name: 'tartlet', price: 150, image: tartletImage },
  { name: 'potato-pastry', price: 450, image: potatoPastryImage },
  { name: 'ant-hill', price: 330, image: antHillImage },
  { name: 'choux-pastry', price: 490, image: chouxPastryImage },
  { name: 'eclair', price: 120, image: eclairImage },
  { name: 'tiramisu', price: 220, image: tiramisuImage }
];

const App = ()=> {
  const [orders, setOrders] = useState<OrderItem[]>([]);

  const addOrder = (dessert: DessertProps) => {
    setOrders(prev => {
      const existingIndex = prev.findIndex((item) => item.name === dessert.name);

      if (existingIndex !== -1) {
        return prev.map((item, index) =>
          index === existingIndex ? { ...item, count: item.count + 1 } : item
        );
      }
      return [
          ...prev,
        {
          name: dessert.name,
          id: dessert.name,
          price: dessert.price,
          count: 1,
        }
      ]
    })
  };

  const removeOrder = (id: string) => {
    setOrders(prev => prev.filter((item) => item.id !== id));
  }

  const totalPrice = orders.reduce((sum, order) =>
    sum + order.price * order.count, 0
  );

  return (
    <div className="container main-container">
      <OrderSection orders={ orders } totalPrice={ totalPrice } removeOrder={ removeOrder }/>

      <div className="desserts-section">
        <h3>Desserts</h3>
        <div className="desserts-wrap">
          {DESSERTS.map((dessert) => {
            return (
                <DessertItem name={ dessert.name }
                             price={ dessert.price }
                             image={ dessert.image }
                             key={ dessert.name }
                             addOrder={ () => addOrder(dessert) }/>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
