import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { deleteProduct } from '../api/products.js'
import ApiProductsList from '../components/ApiProductsList.jsx'
import CreatedProductsTable from '../components/CreatedProductsTable.jsx'
import { deleteCreatedProduct, getCreatedProducts } from '../utils/storage.js'

function ProductsPage() {
  const location = useLocation()
  const [tab, setTab] = useState(location.state?.tab || 'api')
  const [onlyPublished, setOnlyPublished] = useState(false)
  const [createdProducts, setCreatedProducts] = useState(getCreatedProducts)

  async function handleDelete(id) {
    await deleteProduct()
    deleteCreatedProduct(id)
    setCreatedProducts(getCreatedProducts())
  }

  const visibleProducts = onlyPublished
    ? createdProducts.filter((product) => product.published)
    : createdProducts

  return (
    <>
      <h1>Продукты</h1>

      <div className="tabs">
        <button
          className={tab === 'api' ? 'selected' : ''}
          onClick={() => setTab('api')}
        >
          Из API
        </button>
        <button
          className={tab === 'created' ? 'selected' : ''}
          onClick={() => setTab('created')}
        >
          Созданные
        </button>

        {tab === 'created' && (
          <label className="switch">
            <input
              type="checkbox"
              checked={onlyPublished}
              onChange={(event) => setOnlyPublished(event.target.checked)}
            />
            Только опубликованные
          </label>
        )}
      </div>

      {tab === 'api' ? (
        <ApiProductsList />
      ) : (
        <CreatedProductsTable
          products={visibleProducts}
          onDelete={handleDelete}
        />
      )}
    </>
  )
}

export default ProductsPage