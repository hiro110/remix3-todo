import { createRouter, type RequestContext } from 'remix/fetch-router'
import { formData } from 'remix/form-data-middleware'
import { logger } from 'remix/logger-middleware'
import { methodOverride } from 'remix/method-override-middleware'

import { assets } from './assets.ts'
import { auth } from './controllers/auth.tsx'
import { home } from './controllers/home.tsx'
import todosController from './controllers/todos/controller.tsx'
import { loadDatabase } from './middleware/database.ts'
import { routes } from './routes.ts'

// Middleware is applied at runtime; RequestContext is the base for all actions
export type AppContext = RequestContext<Record<string, string>>

const middleware = [
  formData(),
  methodOverride(),
  loadDatabase(),
]

if (process.env.NODE_ENV === 'development') {
  middleware.unshift(logger())
}

export const router = createRouter({ middleware })

router.get(routes.assets, async ({ request }) => {
  let response = await assets.fetch(request)
  return response ?? new Response('Not Found', { status: 404 })
})

router.map(routes.home, home)
router.map(routes.auth, auth)
router.map(routes.todos, todosController)
