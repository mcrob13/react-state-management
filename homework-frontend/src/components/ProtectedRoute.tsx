import React from "react"
import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"
import { RootState } from "../store"

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const token = useSelector((state: RootState) => state.user.token)
  return token ? <>{children}</> : <Navigate to="/" />
}

export default ProtectedRoute
