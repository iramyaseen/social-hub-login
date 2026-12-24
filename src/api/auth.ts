import { API_ROUTES } from '../constants.ts'
import type {
  ApiErrorResponse,
  ForgotPasswordResponse,
  LoginSuccessResponse,
  LoginValues,
} from '../types/auth.ts'

export class AuthApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'AuthApiError'
    this.status = status
  }
}

async function parseJson(response: Response): Promise<unknown> {
  try {
    return await response.json()
  } catch {
    throw new AuthApiError('The server returned an unreadable response.', response.status)
  }
}

function getErrorMessage(payload: unknown, fallback: string) {
  if (
    payload &&
    typeof payload === 'object' &&
    'message' in payload &&
    typeof payload.message === 'string'
  ) {
    return payload.message
  }

  return fallback
}

export async function loginRequest(values: LoginValues): Promise<LoginSuccessResponse> {
  let response: Response

  try {
    response = await fetch(API_ROUTES.login, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email: values.email.trim(),
        password: values.password,
        rememberMe: values.rememberMe,
      }),
    })
  } catch {
    throw new AuthApiError(
      'Unable to reach the login service. Check that the local server is running and try again.',
      0,
    )
  }

  const payload = await parseJson(response)

  if (!response.ok) {
    throw new AuthApiError(
      getErrorMessage(payload, 'Unable to sign in. Please try again.'),
      response.status,
    )
  }

  const success = payload as LoginSuccessResponse
  if (!success.ok || !success.user) {
    throw new AuthApiError('The login service returned an unexpected response.', response.status)
  }

  return success
}

export async function forgotPasswordRequest(email: string): Promise<ForgotPasswordResponse> {
  let response: Response

  try {
    response = await fetch(API_ROUTES.forgotPassword, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ email: email.trim() }),
    })
  } catch {
    throw new AuthApiError(
      'Unable to reach the reset service. Check that the local server is running and try again.',
      0,
    )
  }

  const payload = await parseJson(response)

  if (!response.ok) {
    throw new AuthApiError(
      getErrorMessage(payload as ApiErrorResponse, 'Unable to send a reset link. Please try again.'),
      response.status,
    )
  }

  return payload as ForgotPasswordResponse
}
