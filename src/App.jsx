import { Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import CreatePage from './pages/CreatePage.jsx'
import EditPage from './pages/EditPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'

function App() {
  return (
    <>
      <Header />
      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/create" element={<CreatePage />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/products/:id/edit" element={<EditPage />} />
          <Route path="*" element={<h1>Страница не найдена</h1>} />
        </Routes>
      </main>
    </>
  )
}

export default App