import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../api/products.js'

function ProductPage() {
  const { id } = useParams()
  const [result, setResult] = useState({ id: null, product: null })

  useEffect(() => {
    let ignore = false

    getProduct(id)
      .then((product) => {
        if (!ignore) setResult({ id, product })
      })
      .catch(() => {
        if (!ignore) setResult({ id, product: null })
      })

    return () => {
      ignore = true
    }
  }, [id])

  if (result.id !== id) return <p>Загрузка...</p>
  if (!result.product) return <p>Не удалось загрузить продукт</p>

  const { product } = result

  return (
    <>
      <Link to="/products">← Назад к списку</Link>

      <div className="details">
        <img src={product.thumbnail} alt={product.title} />
        <div>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p><strong>Цена:</strong> ${product.price}</p>
          <p><strong>Категория:</strong> {product.category}</p>
          <p><strong>Бренд:</strong> {product.brand || 'не указан'}</p>
          <p><strong>Рейтинг:</strong> {product.rating}</p>
          <p><strong>В наличии:</strong> {product.stock}</p>
        </div>
      </div>

      <h2>Отзывы</h2>
      {product.reviews.map((review) => (
        <div key={`${review.reviewerEmail}-${review.comment}`} className="review">
          <strong>{review.reviewerName}</strong> — оценка {review.rating} из 5
          <p>{review.comment}</p>
          <small>{new Date(review.date).toLocaleDateString('ru-RU')}</small>
        </div>
      ))}
    </>
  )
}

export default ProductPage