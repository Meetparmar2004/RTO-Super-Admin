import { Navigate } from 'react-router-dom'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { LoginForm } from '@/components/forms/LoginForm'
import { useAuth } from '@/context/AuthContext'

export default function Login() {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  )
}
