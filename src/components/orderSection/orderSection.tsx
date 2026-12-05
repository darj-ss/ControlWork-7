import './orderSection.css'
import type { OrderItem } from '../../types.ts';

interface Props {
    orders: OrderItem[];
    totalPrice: number;
}
const OrderSection = (props: Props) => {
  return (
      <div className="order-section">
          <h3 className="order-title">Order details: </h3>

          { props.orders.length === 0 ? (
              <>
                  <p>Order is empty!</p>
                  <p>Please add some items!</p>
              </>
          ) : (
              <>
              <div className="orders-wrap">
                  {props.orders.map((order) => {
                      const itemTotal = order.price * order.count;

                      return (
                          <div className="order-item" key={order.id}>
                              <p className="order-name">{ order.name }</p>
                              <div className="order-info">
                                  <span className="order-counter">x { order.count }</span>
                                  <span className="order-price">{ itemTotal } KGS</span>
                                  <button>Delete</button>
                              </div>
                          </div>
                      )
                  })}
              </div>
                  {props.orders.length > 0 && (
                      <p className="total-price">Total price: { props.totalPrice } KGS</p>
                  )}
              </>
          )}
      </div>
  )
};

export default OrderSection;