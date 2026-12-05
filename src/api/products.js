const BASE_URL = 'https://dummyjson.com/products'

export async function getProducts(limit) {
  const response = await fetch(`${BASE_URL}?limit=${limit}`)

  if (!response.ok) {
    throw new Error('Не удалось загрузить продукты')
  }

  const data = await response.json()
  return data.products
}