import { useNavigate } from 'react-router-dom'
import { addProduct } from '../api/products.js'
import ProductForm from '../components/ProductForm.jsx'
import { addCreatedProduct } from '../utils/storage.js'

function CreatePage() {
  const navigate = useNavigate()

  async function handleSubmit(values) {
    await addProduct(values)

    addCreatedProduct({
      ...values,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    })

    navigate('/products', { state: { tab: 'created' } })
  }

  return (
    <>
      <h1>Создание продукта</h1>
      <ProductForm onSubmit={handleSubmit} submitText="Создать" />
    </>
  )
}

export default CreatePage