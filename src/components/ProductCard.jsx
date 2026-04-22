import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount)
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{ height: 190, objectFit: 'cover' }}
        loading="lazy"
      />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <h5 className="card-title mb-1">{product.name}</h5>
          <span className="badge text-bg-secondary text-uppercase">{product.category}</span>
        </div>
        <div className="text-muted small mb-2">{product.brand}</div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="fw-semibold">{formatINR(product.price)}</div>
          <div className="small text-muted">⭐ {product.rating}</div>
        </div>

        <div className="mt-auto d-flex gap-2">
          <Link className="btn btn-outline-primary w-100" to={`/product/${product.id}`}>
            View
          </Link>
          <button className="btn btn-primary w-100" onClick={() => addToCart(product)}>
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

