import { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  const [isAuth, setIsAuth] = useState(
    () => localStorage.getItem('isAuth') === 'true',
  )

  function toggleAuth() {
    localStorage.setItem('isAuth', String(!isAuth))
    setIsAuth(!isAuth)
  }

  return (
    <header className="header">
      <strong>Products App</strong>
      <nav className="nav">
        <NavLink to="/products" end>Продукты</NavLink>
        <NavLink to="/products/create">Создать</NavLink>
      </nav>
      <button onClick={toggleAuth}>{isAuth ? 'Выйти' : 'Войти'}</button>
    </header>
  )
}

export default Header