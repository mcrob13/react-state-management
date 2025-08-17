import React from "react"
import { useNavigate } from "react-router-dom"

const MainPage: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="main-container">
      <h1>Добро пожаловать в Глобальный Чат</h1>
      <button onClick={() => navigate("/register")}>Зарегистрироваться</button>
      <button onClick={() => navigate("/login")}>Войти</button>
    </div>
  )
}

export default MainPage
