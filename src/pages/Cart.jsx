import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import { useCart } from '../context/CartContext'

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount)
}

export default function Cart() {
  const { lineItems, subtotal, setQty, removeFromCart, clearCart } = useCart()

  const shipping = subtotal > 0 ? 199 : 0
  const total = subtotal + shipping

  if (!lineItems.length) {
    return (
      <div className="container">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h1 className="h4 mb-2">Your cart is empty</h1>
            <div className="text-muted mb-3">Add some devices to see them here.</div>
            <Link to="/" className="btn btn-primary">
              Browse products
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-2 mb-3">
        <div>
          <h1 className="h4 mb-1">Cart</h1>
          <div className="text-muted">Review items and update quantities.</div>
        </div>
        <div className="d-flex gap-2">
          <Link to="/" className="btn btn-outline-secondary">
            Continue shopping
          </Link>
          <button className="btn btn-outline-danger" onClick={clearCart}>
            Clear cart
          </button>
        </div>
      </div>

      <div className="row g-3 align-items-start">
        <div className="col-12 col-lg-8 d-flex flex-column gap-3">
          {lineItems.map((li) => (
            <CartItem
              key={li.product.id}
              lineItem={li}
              onQtyChange={(qty) => setQty(li.product.id, qty)}
              onRemove={() => removeFromCart(li.product.id)}
            />
          ))}
        </div>

        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">Order Summary</h2>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal</span>
                <span className="fw-semibold">{formatINR(subtotal)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Shipping</span>
                <span className="fw-semibold">{formatINR(shipping)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <span className="fw-semibold">Total</span>
                <span className="fw-bold">{formatINR(total)}</span>
              </div>

              <button
                className="btn btn-success w-100"
                onClick={() => alert('Demo checkout: order placed!')}
              >
                Checkout
              </button>

              <div className="text-muted small mt-2">
                This is a demo UI (no payment gateway).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

