import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Connect, Plugin } from 'vite'
import { DEMO_CREDENTIALS } from '../src/constants.ts'

const NETWORK_DELAY_MS = 750

type LoginBody = {
  email?: unknown
  password?: unknown
  rememberMe?: unknown
}

function delay(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer | string) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
    })
    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf8'))
    })
    req.on('error', reject)
  })
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(payload))
}

function getPath(req: IncomingMessage) {
  return req.url?.split('?')[0] ?? ''
}

async function handleLogin(req: IncomingMessage, res: ServerResponse) {
  let parsed: LoginBody

  try {
    parsed = JSON.parse(await readBody(req)) as LoginBody
  } catch {
    sendJson(res, 400, {
      ok: false,
      message: 'The login request was not valid JSON.',
    })
    return
  }

  const email = typeof parsed.email === 'string' ? parsed.email.trim().toLowerCase() : ''
  const password = typeof parsed.password === 'string' ? parsed.password : ''

  if (!email || !password) {
    sendJson(res, 400, {
      ok: false,
      message: 'Email and password are required.',
    })
    return
  }

  await delay(NETWORK_DELAY_MS)

  const isValidUser =
    email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password

  if (!isValidUser) {
    sendJson(res, 401, {
      ok: false,
      message: 'Email or password is incorrect. Check the demo credentials and try again.',
    })
    return
  }

  sendJson(res, 200, {
    ok: true,
    user: {
      name: DEMO_CREDENTIALS.name,
      email: DEMO_CREDENTIALS.email,
      role: 'Client partner',
    },
  })
}

async function handleForgotPassword(req: IncomingMessage, res: ServerResponse) {
  let parsed: { email?: unknown }

  try {
    parsed = JSON.parse(await readBody(req)) as { email?: unknown }
  } catch {
    sendJson(res, 400, {
      ok: false,
      message: 'The reset request was not valid JSON.',
    })
    return
  }

  const email = typeof parsed.email === 'string' ? parsed.email.trim() : ''

  if (!email) {
    sendJson(res, 400, {
      ok: false,
      message: 'Email address is required.',
    })
    return
  }

  await delay(NETWORK_DELAY_MS)

  sendJson(res, 200, {
    ok: true,
    message:
      'If an account exists for that email, a reset link has been sent. This is a demo flow, so no email is delivered.',
  })
}

async function handleAuthRequest(
  req: IncomingMessage,
  res: ServerResponse,
  next: Connect.NextFunction,
) {
  const path = getPath(req)

  if (!path.startsWith('/api/')) {
    next()
    return
  }

  if (req.method === 'POST' && path === '/api/login') {
    await handleLogin(req, res)
    return
  }

  if (req.method === 'POST' && path === '/api/forgot-password') {
    await handleForgotPassword(req, res)
    return
  }

  sendJson(res, 404, {
    ok: false,
    message: 'This mock API route does not exist.',
  })
}

function attachMockApi(middlewares: Connect.Server) {
  middlewares.use((req, res, next) => {
    void handleAuthRequest(req, res, next).catch(() => {
      if (!res.headersSent) {
        sendJson(res, 500, {
          ok: false,
          message: 'The mock login service is temporarily unavailable.',
        })
      }
    })
  })
}

export function mockAuthApi(): Plugin {
  return {
    name: 'mock-auth-api',
    configureServer(server) {
      attachMockApi(server.middlewares)
    },
    configurePreviewServer(server) {
      attachMockApi(server.middlewares)
    },
  }
}
