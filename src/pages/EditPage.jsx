import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteProduct, updateProduct } from '../api/products.js'
import ConfirmModal from '../components/ConfirmModal.jsx'
import ProductForm from '../components/ProductForm.jsx'
import {
  deleteCreatedProduct,
  getCreatedProduct,
  updateCreatedProduct,
} from '../utils/storage.js'

function EditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product] = useState(() => getCreatedProduct(id))
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  if (!product) {
    return (
      <>
        <p>Продукт не найден</p>
        <Link to="/products">← Назад к списку</Link>
      </>
    )
  }

  async function handleSubmit(values) {
    await updateProduct(values)
    updateCreatedProduct(id, values)
    navigate('/products', { state: { tab: 'created' } })
  }

  async function handleDelete() {
    setDeleteError('')
    try {
      await deleteProduct()
      deleteCreatedProduct(id)
      navigate('/products', { state: { tab: 'created' } })
    } catch {
      setIsConfirmOpen(false)
      setDeleteError('Не удалось удалить продукт')
    }
  }

  const initialValues = {
    title: product.title,
    price: product.price,
    description: product.description,
    published: product.published,
  }

  return (
    <>
      <h1>Редактирование продукта</h1>
      <ProductForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitText="Сохранить"
      />

      <button
        className="danger delete-button"
        onClick={() => setIsConfirmOpen(true)}
      >
        Удалить продукт
      </button>
      {deleteError && <p className="error">{deleteError}</p>}

      {isConfirmOpen && (
        <ConfirmModal
          text={`Удалить продукт «${product.title}»?`}
          onConfirm={handleDelete}
          onCancel={() => setIsConfirmOpen(false)}
        />
      )}
    </>
  )
}

export default EditPage