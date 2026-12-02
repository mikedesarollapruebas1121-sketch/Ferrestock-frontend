import { useState, useEffect } from 'react'
import { consultarDashboard } from '../services/dashboardService.js'

export default function useDashboard() {
  const [resumen, setResumen] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    consultarDashboard()
      .then(setResumen)
      .catch(error => setError(error.message))
  }, [])

  return { resumen, error }
}