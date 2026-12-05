import { Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'

function App() {
  return (
    <>
      <Header />
      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<h1>Список продуктов</h1>} />
          <Route path="/products/create" element={<h1>Создание продукта</h1>} />
          <Route path="/products/:id" element={<h1>Страница продукта</h1>} />
          <Route path="/products/:id/edit" element={<h1>Редактирование</h1>} />
          <Route path="*" element={<h1>Страница не найдена</h1>} />
        </Routes>
      </main>
    </>
  )
}

export default App