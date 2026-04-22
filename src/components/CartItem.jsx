function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount)
}

export default function CartItem({ lineItem, onQtyChange, onRemove }) {
  const { product, qty } = lineItem
  const lineTotal = qty * product.price

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-2">
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded"
              style={{ width: '100%', height: 90, objectFit: 'cover' }}
              loading="lazy"
            />
          </div>

          <div className="col-12 col-md-4">
            <div className="fw-semibold">{product.name}</div>
            <div className="text-muted small">{product.brand}</div>
            <div className="text-muted small text-uppercase">{product.category}</div>
          </div>

          <div className="col-12 col-md-3">
            <label className="form-label small mb-1">Quantity</label>
            <input
              type="number"
              min={1}
              className="form-control"
              value={qty}
              onChange={(e) => onQtyChange(Number(e.target.value))}
            />
          </div>

          <div className="col-12 col-md-3 text-md-end">
            <div className="fw-semibold">{formatINR(lineTotal)}</div>
            <div className="text-muted small">{formatINR(product.price)} each</div>
            <button className="btn btn-link text-danger px-0 mt-2" onClick={onRemove}>
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

