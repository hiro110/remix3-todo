import * as fs from 'node:fs'
import { DatabaseSync } from 'node:sqlite'

import { createDatabase } from 'remix/data-table'
import { createSqliteDatabaseAdapter } from 'remix/data-table-sqlite'
import { createMigrationRunner } from 'remix/data-table/migrations'
import { loadMigrations } from 'remix/data-table/migrations/node'

fs.mkdirSync('./db', { recursive: true })

let sqlite = new DatabaseSync('./db/app.db')
let adapter = createSqliteDatabaseAdapter(sqlite)
export let db = createDatabase(adapter)

export async function runMigrations() {
  let migrations = await loadMigrations('./db/migrations')
  let runner = createMigrationRunner(adapter, migrations)
  await runner.up()
}
