import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { registerUser } from "../features/user/userSlice"
import { useNavigate } from "react-router-dom"
import { RootState } from "../store"

const RegisterPage: React.FC = () => {
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<{ name?: string; password?: string }>({})
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { error } = useSelector((state: RootState) => state.user)

  const validate = () => {
    const newErrors: typeof errors = {}
    if (!name.trim()) newErrors.name = "Имя обязательно"
    if (!password || password.length < 6)
      newErrors.password = "Пароль минимум 6 символов"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      dispatch(registerUser({ name, password }) as any).then((result: any) => {
        if (result.meta.requestStatus === "fulfilled") {
          navigate("/chat")
        }
      })
    }
  }

  return (
    <div className="auth-container">
      <h2>Регистрация</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Имя"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        {errors.name && <p className="error">{errors.name}</p>}
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}
        {error && <p className="error">{error}</p>}
        <button type="submit">Зарегистрироваться</button>
      </form>
    </div>
  )
}

export default RegisterPage
