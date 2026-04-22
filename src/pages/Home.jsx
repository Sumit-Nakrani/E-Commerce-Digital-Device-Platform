import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, products } from '../data/products'

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedCategory = searchParams.get('category') ?? 'all'
  const q = (searchParams.get('q') ?? '').trim().toLowerCase()

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = selectedCategory === 'all' ? true : p.category === selectedCategory
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [selectedCategory, q])

  function setCategory(categoryId) {
    const next = new URLSearchParams(searchParams)
    if (!categoryId || categoryId === 'all') next.delete('category')
    else next.set('category', categoryId)
    setSearchParams(next)
  }

  return (
    <div className="container">
      <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3 mb-4">
        <div>
          <h1 className="h3 mb-1">Digital Devices Store</h1>
          <div className="text-muted">Mobiles, laptops, and accessories — all in one place.</div>
        </div>

        <div className="d-flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = (selectedCategory ?? 'all') === c.id
            return (
              <button
                key={c.id}
                className={`btn ${active ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="row g-3">
        {filtered.length ? (
          filtered.map((p) => (
            <div key={p.id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
              <ProductCard product={p} />
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="alert alert-info mb-0">
              No products found. Try a different category or search.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

