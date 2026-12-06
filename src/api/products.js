const BASE_URL = 'https://dummyjson.com/products'

async function request(url, options) {
  const response = await fetch(url, options)

  if (!response.ok) {
    throw new Error('Ошибка запроса')
  }

  return response.json()
}

export async function getProducts(limit) {
  const data = await request(`${BASE_URL}?limit=${limit}`)
  return data.products
}

export function getProduct(id) {
  return request(`${BASE_URL}/${id}`)
}

export function addProduct(product) {
  return request(`${BASE_URL}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })
}