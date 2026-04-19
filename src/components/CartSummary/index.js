import {useState} from 'react'
import Popup from 'reactjs-popup'
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => {
  const [isOrderPlaced, setIsOrderPlaced] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('')

  const onClickConfirm = () => {
    setIsOrderPlaced(true)
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        let total = 0
        cartList.forEach(eachCartItem => {
          total += eachCartItem.price * eachCartItem.quantity
        })

        return (
          <div className="cart-summary-container">
            <h1 className="order-total-value">
              <span className="order-total-label">Order Total:</span> Rs {total}
              /-
            </h1>
            <p className="total-items">{cartList.length} Items in cart</p>

            <Popup
              modal
              trigger={
                <button type="button" className="checkout-btn">
                  Checkout
                </button>
              }
            >
              {close => (
                <div className="popup-container">
                  {isOrderPlaced ? (
                    <p className="success-message">
                      Your order has been placed successfully
                    </p>
                  ) : (
                    <>
                      <h1 className="payment-heading">Payment Options</h1>
                      <div className="payment-options">
                        <input type="radio" id="netBanking" disabled />
                        <label htmlFor="netBanking">Net Banking</label>
                        <br />
                        <input
                          type="radio"
                          id="cod"
                          name="payment"
                          onChange={() => setPaymentMethod('COD')}
                        />
                        <label htmlFor="cod">Cash on Delivery</label>
                      </div>
                      <div className="order-summary">
                        <p>Items: {cartList.length}</p>
                        <p>Total: Rs {total}/-</p>
                        <button
                          type="button"
                          className="confirm-btn"
                          disabled={paymentMethod !== 'COD'}
                          onClick={onClickConfirm}
                        >
                          Confirm Order
                        </button>
                      </div>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => close()}
                    className="close-btn"
                  >
                    Close
                  </button>
                </div>
              )}
            </Popup>
          </div>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartSummary
