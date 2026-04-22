import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount)
}

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="container">
        <div className="alert alert-warning">
          Product not found. <Link to="/">Go back</Link>.
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="mb-3">
        <Link to="/" className="text-decoration-none">
          ← Back to products
        </Link>
      </div>

      <div className="card shadow-sm overflow-hidden">
        <div className="row g-0">
          <div className="col-12 col-lg-6">
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid"
              style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 320 }}
            />
          </div>
          <div className="col-12 col-lg-6">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-start gap-2">
                <h2 className="h4 mb-1">{product.name}</h2>
                <span className="badge text-bg-secondary text-uppercase">{product.category}</span>
              </div>
              <div className="text-muted mb-3">{product.brand}</div>

              <div className="d-flex flex-wrap gap-2 mb-3">
                <span className="badge text-bg-light border">⭐ {product.rating}</span>
                <span className="badge text-bg-light border">{product.stock} in stock</span>
              </div>

              <div className="display-6 fw-semibold mb-3">{formatINR(product.price)}</div>
              <p className="text-muted mb-4">{product.description}</p>

              <div className="d-flex flex-column flex-sm-row gap-2">
                <button className="btn btn-primary btn-lg" onClick={() => addToCart(product)}>
                  Add to cart
                </button>
                <Link className="btn btn-outline-dark btn-lg" to="/cart">
                  Go to cart
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

