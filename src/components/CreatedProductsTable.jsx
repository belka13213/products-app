import { useState } from 'react'
import { Link } from 'react-router-dom'
import ConfirmModal from './ConfirmModal.jsx'

function CreatedProductsTable({ products, onDelete }) {
  const [productToDelete, setProductToDelete] = useState(null)
  const [error, setError] = useState('')

  async function handleConfirm() {
    setError('')
    try {
      await onDelete(productToDelete.id)
    } catch {
      setError('Не удалось удалить продукт')
    }
    setProductToDelete(null)
  }

  if (products.length === 0) {
    return <p>Созданных продуктов нет</p>
  }

  return (
    <>
      {error && <p className="error">{error}</p>}

      <table className="table">
        <thead>
          <tr>
            <th>Название</th>
            <th>Цена</th>
            <th>Описание</th>
            <th>Статус</th>
            <th>Дата создания</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.title}</td>
              <td>${product.price}</td>
              <td>{product.description}</td>
              <td>{product.published ? 'Опубликован' : 'Не опубликован'}</td>
              <td>{new Date(product.createdAt).toLocaleString('ru-RU')}</td>
              <td className="actions">
                <Link to={`/products/${product.id}/edit`}>Редактировать</Link>
                <button
                  className="danger"
                  onClick={() => setProductToDelete(product)}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {productToDelete && (
        <ConfirmModal
          text={`Удалить продукт «${productToDelete.title}»?`}
          onConfirm={handleConfirm}
          onCancel={() => setProductToDelete(null)}
        />
      )}
    </>
  )
}

export default CreatedProductsTable