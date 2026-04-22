import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''

  function onSubmit(e) {
    e.preventDefault()
    const next = new URLSearchParams(searchParams)
    if (q.trim()) next.set('q', q.trim())
    else next.delete('q')
    setSearchParams(next)
    navigate({ pathname: '/', search: next.toString() })
  }

  function onChange(val) {
    const next = new URLSearchParams(searchParams)
    if (val.trim()) next.set('q', val)
    else next.delete('q')
    setSearchParams(next)
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-semibold" to="/">
          Ecomm Devices
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
          aria-controls="nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
          </ul>

          <form className="d-flex gap-2 me-lg-3 my-2 my-lg-0" onSubmit={onSubmit}>
            <input
              className="form-control"
              value={q}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Search devices…"
              aria-label="Search"
              style={{ minWidth: 220 }}
            />
            <button className="btn btn-outline-light" type="submit">
              Search
            </button>
          </form>

          <Link className="btn btn-warning position-relative" to="/cart">
            Cart
            {totalItems > 0 ? (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {totalItems}
              </span>
            ) : null}
          </Link>
        </div>
      </div>
    </nav>
  )
}

