import api from '@/services/api'
import { TOKEN_KEY, REFRESH_TOKEN_KEY, OTP_PURPOSE } from '@/lib/constants'
import { getErrorMessage } from '@/lib/authErrors'

const USER_KEY = 'rto_admin_user'

function getStorage(rememberMe) {
  return rememberMe ? localStorage : sessionStorage
}

function getTokenStorage() {
  if (localStorage.getItem(TOKEN_KEY)) return localStorage
  if (sessionStorage.getItem(TOKEN_KEY)) return sessionStorage
  return null
}

function unwrapData(response) {
  return response?.data?.data ?? response?.data ?? response
}

/**
 * Normalizes login API response across common backend shapes.
 */
function normalizeAuthResponse(data) {
  const payload = data?.data ?? data

  const token =
    payload?.token ??
    payload?.accessToken ??
    payload?.access_token ??
    payload?.jwt

  const refreshToken = payload?.refreshToken ?? payload?.refresh_token

  const user =
    payload?.user ??
    payload?.admin ??
    payload?.profile ??
    (payload?.id || payload?.email
      ? {
          id: payload.id,
          name: payload.name ?? payload.fullName ?? payload.email?.split('@')[0],
          email: payload.email,
          role: payload.role ?? 'super_admin',
        }
      : null)

  return { token, refreshToken, user }
}

export const authService = {
  async login({ email, password, rememberMe = false }) {
    const { data } = await api.post('/auth/login', { email, password })
    const { token, refreshToken, user } = normalizeAuthResponse(data)

    if (!token) {
      throw new Error('Invalid response from server. No token received.')
    }

    const storage = getStorage(rememberMe)
    storage.setItem(TOKEN_KEY, token)
    if (refreshToken) storage.setItem(REFRESH_TOKEN_KEY, refreshToken)

    const userProfile = user ?? { email, name: email.split('@')[0], role: 'super_admin' }
    localStorage.setItem(USER_KEY, JSON.stringify(userProfile))

    return { user: userProfile, token, refreshToken }
  },

  async register(formData) {
    const { data } = await api.post('/auth/register', formData)
    return data
  },

  async forgotPassword(email) {
    const { data } = await api.post('/auth/forgot-password', { email })
    return {
      message: data?.message ?? 'If an account exists for this email, a reset code has been sent.',
      data: unwrapData(data),
    }
  },

  async verifyOtp({ email, otp, purpose = OTP_PURPOSE.PASSWORD_RESET }) {
    const { data } = await api.post('/auth/verify-otp', { email, otp, purpose })
    const payload = unwrapData(data)
    const resetToken = payload?.resetToken

    if (!resetToken) {
      throw new Error('Invalid response from server. No reset token received.')
    }

    return {
      message: data?.message ?? 'Code verified.',
      resetToken,
    }
  },

  async resendOtp({ email, purpose = OTP_PURPOSE.PASSWORD_RESET }) {
    const { data } = await api.post('/auth/resend-otp', { email, purpose })
    return {
      message: data?.message ?? 'If applicable, a code has been sent to your email.',
    }
  },

  async resetPassword(password, resetToken) {
    const { data } = await api.post(
      '/auth/reset-password',
      { password },
      { headers: { Authorization: `Bearer ${resetToken}` } }
    )
    return {
      message: data?.message ?? 'Password has been reset. You can log in with your new password.',
    }
  },

  async logout() {
    try {
      await api.post('/auth/logout')
    } catch {
      // Proceed with local cleanup even if logout API fails
    }

    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(REFRESH_TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    sessionStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(REFRESH_TOKEN_KEY)
  },

  getCurrentUser() {
    const stored = localStorage.getItem(USER_KEY)
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch {
        return null
      }
    }
    return null
  },

  isAuthenticated() {
    return !!(localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY))
  },

  getTokenStorage,
  getErrorMessage,
}
