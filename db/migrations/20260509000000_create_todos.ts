import { createMigration } from 'remix/data-table/migrations'

import { todos } from '../../app/data/schema.ts'

export default createMigration({
  async up({ schema }) {
    await schema.createTable(todos)
  },
  async down({ schema }) {
    await schema.dropTable('todos')
  },
})
