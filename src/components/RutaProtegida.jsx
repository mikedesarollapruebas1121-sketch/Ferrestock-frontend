import { Navigate } from 'react-router-dom'

export default function RutaProtegida({ autorizado, children }) {
  return autorizado ? children : <Navigate to="/login" replace />
}