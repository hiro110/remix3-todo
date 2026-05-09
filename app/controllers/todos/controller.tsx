import * as s from 'remix/data-schema'
import * as f from 'remix/data-schema/form-data'
import { minLength } from 'remix/data-schema/checks'
import { Database } from 'remix/data-table'
import { redirect } from 'remix/response/redirect'

import { routes } from '../../routes.ts'
import { todos } from '../../data/schema.ts'
import { render } from '../../utils/render.tsx'
import { TodoPage } from './page.tsx'

const createSchema = f.object({
  title: f.field(s.string().pipe(minLength(1))),
})

// Using plain object (no satisfies Controller<...>) to avoid beta type-system friction.
// The runtime context provides Database and FormData via middleware.
export default {
  actions: {
    async create({ get, request }: any) {
      let formData: globalThis.FormData = (get as Function)(FormData)
      let parsed = s.parseSafe(createSchema, formData)
      if (!parsed.success) {
        let db = (get as Function)(Database)
        let allTodos = await db.findMany(todos, { orderBy: ['created_at', 'asc'] })
        return render(
          <TodoPage todos={allTodos} error="タスクのタイトルを入力してください" />,
          request,
          { status: 400 },
        )
      }

      let db = (get as Function)(Database)
      await db.create(todos, {
        title: parsed.value.title.trim(),
        completed: false,
        created_at: Date.now(),
      })

      return redirect(routes.home.href(), 303)
    },

    async toggle({ get, params }: any) {
      let db = (get as Function)(Database)
      let id = Number(params.id)
      let todo = await db.find(todos, id)
      if (!todo) return new Response('Not Found', { status: 404 })

      await db.update(todos, id, { completed: !todo.completed })
      return redirect(routes.home.href(), 303)
    },

    async destroy({ get, params }: any) {
      let db = (get as Function)(Database)
      let id = Number(params.id)
      let todo = await db.find(todos, id)
      if (!todo) return new Response('Not Found', { status: 404 })

      await db.delete(todos, id)
      return redirect(routes.home.href(), 303)
    },
  },
}
