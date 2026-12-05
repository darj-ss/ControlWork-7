import './orderSection.css'

import type { OrderItem } from '../../types.ts'

import TrashIcon from '../../assets/icons/trashIcon.tsx'

interface Props {
    orders: OrderItem[];
    totalPrice: number;
    removeOrder: (id: string) => void;
}
const OrderSection = (props: Props) => {
  const { orders, totalPrice, removeOrder } = props;
    return (
      <div className="order-section">
          <h3 className="order-title">Order details: </h3>

          { orders.length === 0 ? (
              <>
                  <p>Order is empty!</p>
                  <p>Please add some items!</p>
              </>
          ) : (
              <>
              <div className="orders-wrap">
                  {orders.map((order) => {
                      const itemTotal = order.price * order.count;

                      return (
                          <div className="order-item" key={order.id}>
                              <p className="order-name">{ order.name }</p>
                              <div className="order-info">
                                  <span className="order-counter">x { order.count }</span>
                                  <span className="order-price">{ itemTotal } KGS</span>
                                  <button type="button"
                                          className="remove-btn"
                                          aria-label={`Delete ${order.name}`}
                                          onClick={ () => removeOrder(order.id) }>
                                      <TrashIcon aria-hidden="true"/>
                                  </button>
                              </div>
                          </div>
                      )
                  })}
              </div>
                  <p className="total-price">
                      <span>Total price:</span> { totalPrice } KGS</p>
              </>
          )}
      </div>
  )
};

export default OrderSection;