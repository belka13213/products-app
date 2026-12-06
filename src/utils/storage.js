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