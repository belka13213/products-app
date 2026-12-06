const KEY = 'createdProducts'

export function getCreatedProducts() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export function saveCreatedProducts(products) {
  localStorage.setItem(KEY, JSON.stringify(products))
}

export function addCreatedProduct(product) {
  saveCreatedProducts([...getCreatedProducts(), product])
}

export function getCreatedProduct(id) {
  return getCreatedProducts().find((product) => product.id === id)
}

export function updateCreatedProduct(id, values) {
  saveCreatedProducts(
    getCreatedProducts().map((product) =>
      product.id === id ? { ...product, ...values } : product,
    ),
  )
}

export function deleteCreatedProduct(id) {
  saveCreatedProducts(
    getCreatedProducts().filter((product) => product.id !== id),
  )
}