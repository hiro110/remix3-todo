import { column as c, table } from 'remix/data-table'
import type { TableRow } from 'remix/data-table'

export const todos = table({
  name: 'todos',
  columns: {
    id: c.integer().primaryKey().autoIncrement(),
    title: c.text().notNull(),
    completed: c.boolean(),
    created_at: c.integer().notNull(),
  },
})

export type Todo = TableRow<typeof todos>
