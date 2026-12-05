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


interface OrderItem {
  name: string;
  id: string;
  price: number;
  count: number;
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

  const totalPrice = orders.reduce((sum, order) =>
    sum + order.price * order.count, 0
  );

  return (
    <div className="container main-container">
      <div className="order-section">
        <h3 className="order-title">Order details: </h3>
        <div className="orders-wrap">
          {orders.map((order) => {
            const itemTotal = order.price * order.count;

            return (
                <div className="order-item" key={order.id}>
                  <p className="order-name">{ order.name }</p>
                  <div className="order-info">
                    <span className="order-counter">x { order.count }</span>
                    <span className="order-price">{ itemTotal } KGS</span>
                  </div>
                </div>
            )
          })}
        </div>
        {orders.length > 0 && (
            <p className="total-price">Total price: { totalPrice } KGS</p>
        )}
      </div>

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
