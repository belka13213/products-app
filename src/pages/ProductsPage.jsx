import { useEffect, useState } from 'react'
import { getProducts } from '../api/products.js'
import ProductCard from '../components/ProductCard.jsx'

const LIMITS = [8, 16, 20]

function ProductsPage() {
  const [limit, setLimit] = useState(8)
  const [result, setResult] = useState({ limit: null, products: [], error: '' })
  const isLoading = result.limit !== limit

  useEffect(() => {
    let ignore = false

    getProducts(limit)
      .then((products) => {
        if (!ignore) setResult({ limit, products, error: '' })
      })
      .catch(() => {
        if (!ignore) {
          setResult({ limit, products: [], error: 'Ошибка загрузки' })
        }
      })

    return () => {
      ignore = true
    }
  }, [limit])

  return (
    <>
      <h1>Список продуктов</h1>

      <div className="limits">
        {LIMITS.map((value) => (
          <button
            key={value}
            className={value === limit ? 'selected' : ''}
            onClick={() => setLimit(value)}
          >
            {value} продуктов
          </button>
        ))}
      </div>

      {isLoading && <p>Загрузка...</p>}
      {!isLoading && result.error && <p>{result.error}</p>}

      <div className="grid">
        {result.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}

export default ProductsPage