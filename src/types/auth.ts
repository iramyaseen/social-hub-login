export type Theme = 'light' | 'dark'

export type LoginValues = {
  email: string
  password: string
  rememberMe: boolean
}

export type LoginErrors = {
  email?: string
  password?: string
}

export type AuthUser = {
  name: string
  email: string
  role: string
}

export type LoginSuccessResponse = {
  ok: true
  user: AuthUser
}

export type ApiErrorResponse = {
  ok: false
  message: string
}

export type ForgotPasswordResponse = {
  ok: true
  message: string
}
