import type { BuildAction } from 'remix/fetch-router'
import { Database } from 'remix/data-table'

import type { routes } from '../routes.ts'
import { todos } from '../data/schema.ts'
import { render } from '../utils/render.tsx'
import { TodoPage } from './todos/page.tsx'

export const home: BuildAction<'GET', typeof routes.home> = {
  async handler({ get, request }) {
    let db = (get as Function)(Database)
    let allTodos = await db.findMany(todos, { orderBy: ['created_at', 'asc'] })
    return render(<TodoPage todos={allTodos} />, request)
  },
}
