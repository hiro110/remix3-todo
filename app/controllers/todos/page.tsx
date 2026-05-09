import { css } from 'remix/ui'

import type { Todo } from '../../data/schema.ts'
import { routes } from '../../routes.ts'

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif"

export interface TodoPageProps {
  todos: Todo[]
  error?: string
}

export function TodoPage() {
  return ({ todos, error }: TodoPageProps) => {
    let pending = todos.filter((t) => !t.completed)
    let completed = todos.filter((t) => t.completed)

    return (
      <html lang="ja">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          <title>ToDo — Remix 3</title>
          <script
            type="module"
            src={routes.assets.href({ path: 'app/assets/entry.ts' })}
          ></script>
        </head>
        <body
          mix={css({
            '--bg': '#f5f5f5',
            '--surface': '#ffffff',
            '--border': '#e0e0e0',
            '--text': '#1a1a1a',
            '--text-secondary': '#6b6b6b',
            '--accent': '#2563eb',
            '--accent-hover': '#1d4ed8',
            '--danger': '#dc2626',
            '--danger-hover': '#b91c1c',
            '--success': '#16a34a',
            '@media (prefers-color-scheme: dark)': {
              '--bg': '#111827',
              '--surface': '#1f2937',
              '--border': '#374151',
              '--text': '#f9fafb',
              '--text-secondary': '#9ca3af',
              '--accent': '#3b82f6',
              '--accent-hover': '#2563eb',
              '--danger': '#ef4444',
              '--danger-hover': '#dc2626',
              '--success': '#22c55e',
            },
            '& *, & *::before, & *::after': { boxSizing: 'border-box' },
            margin: 0,
            padding: '48px 16px',
            minHeight: '100vh',
            background: 'var(--bg)',
            color: 'var(--text)',
            fontFamily: FONT_STACK,
            fontSize: '16px',
            lineHeight: 1.5,
          })}
        >
          <main
            mix={css({
              maxWidth: '560px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '32px',
            })}
          >
            <Header />
            <AddForm error={error} />
            {todos.length === 0 ? (
              <EmptyState />
            ) : (
              <>
                {pending.length > 0 && (
                  <Section title="未完了" count={pending.length}>
                    {pending.map((todo) => (
                      <TodoItem key={todo.id} todo={todo} />
                    ))}
                  </Section>
                )}
                {completed.length > 0 && (
                  <Section title="完了" count={completed.length}>
                    {completed.map((todo) => (
                      <TodoItem key={todo.id} todo={todo} />
                    ))}
                  </Section>
                )}
              </>
            )}
          </main>
        </body>
      </html>
    )
  }
}

function Header() {
  return () => (
    <header
      mix={css({
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
      })}
    >
      <h1
        mix={css({
          margin: 0,
          fontSize: '28px',
          fontWeight: 700,
          letterSpacing: '-0.5px',
          color: 'var(--text)',
        })}
      >
        ToDo
      </h1>
      <p
        mix={css({
          margin: 0,
          fontSize: '14px',
          color: 'var(--text-secondary)',
        })}
      >
        Powered by Remix 3
      </p>
    </header>
  )
}

function AddForm() {
  return ({ error }: { error?: string }) => (
    <form
      method="post"
      action={routes.todos.create.href()}
      mix={css({
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      })}
    >
      <div
        mix={css({
          display: 'flex',
          gap: '8px',
        })}
      >
        <input
          type="text"
          name="title"
          placeholder="新しいタスクを入力..."
          autoComplete="off"
          required
          mix={css({
            flex: 1,
            padding: '10px 14px',
            fontSize: '16px',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            background: 'var(--surface)',
            color: 'var(--text)',
            outline: 'none',
            transition: 'border-color 150ms ease',
            '&:focus': {
              borderColor: 'var(--accent)',
            },
            '&::placeholder': {
              color: 'var(--text-secondary)',
            },
          })}
        />
        <button
          type="submit"
          mix={css({
            padding: '10px 20px',
            fontSize: '15px',
            fontWeight: 600,
            color: '#fff',
            background: 'var(--accent)',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            transition: 'background-color 150ms ease',
            '&:hover': { background: 'var(--accent-hover)' },
            '&:active': { transform: 'scale(0.98)' },
          })}
        >
          追加
        </button>
      </div>
      {error && (
        <p
          mix={css({
            margin: 0,
            fontSize: '14px',
            color: 'var(--danger)',
          })}
        >
          {error}
        </p>
      )}
    </form>
  )
}

function Section() {
  return ({
    title,
    count,
    children,
  }: {
    title: string
    count: number
    children: unknown
  }) => (
    <section
      mix={css({
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      })}
    >
      <h2
        mix={css({
          margin: 0,
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: 'var(--text-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        })}
      >
        {title}
        <span
          mix={css({
            fontSize: '11px',
            background: 'var(--border)',
            borderRadius: '10px',
            padding: '1px 6px',
          })}
        >
          {count}
        </span>
      </h2>
      <ul
        mix={css({
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        })}
      >
        {children as never}
      </ul>
    </section>
  )
}

function TodoItem() {
  return ({ todo }: { todo: Todo }) => (
    <li
      mix={css({
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 14px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        transition: 'border-color 150ms ease',
        '&:hover': { borderColor: 'var(--accent)' },
      })}
    >
      <form
        method="post"
        action={routes.todos.toggle.href({ id: String(todo.id) })}
        mix={css({ display: 'contents' })}
      >
        <button
          type="submit"
          title={todo.completed ? '未完了に戻す' : '完了にする'}
          mix={css({
            flexShrink: 0,
            width: '22px',
            height: '22px',
            borderRadius: '50%',
            border: todo.completed ? 'none' : '2px solid var(--border)',
            background: todo.completed ? 'var(--success)' : 'transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: '13px',
            transition: 'all 150ms ease',
            '&:hover': {
              borderColor: 'var(--success)',
              background: todo.completed ? 'var(--success)' : 'rgba(34,197,94,0.15)',
            },
          })}
        >
          {todo.completed ? '✓' : ''}
        </button>
      </form>
      <span
        mix={css({
          flex: 1,
          fontSize: '15px',
          color: todo.completed ? 'var(--text-secondary)' : 'var(--text)',
          textDecoration: todo.completed ? 'line-through' : 'none',
          wordBreak: 'break-word',
        })}
      >
        {todo.title}
      </span>
      <form
        method="post"
        action={routes.todos.destroy.href({ id: String(todo.id) })}
        mix={css({ display: 'contents' })}
      >
        <button
          type="submit"
          title="削除"
          mix={css({
            flexShrink: 0,
            padding: '4px 8px',
            fontSize: '13px',
            color: 'var(--text-secondary)',
            background: 'transparent',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'color 150ms ease, background 150ms ease',
            '&:hover': {
              color: 'var(--danger)',
              background: 'rgba(220,38,38,0.1)',
            },
          })}
        >
          削除
        </button>
      </form>
    </li>
  )
}

function EmptyState() {
  return () => (
    <div
      mix={css({
        textAlign: 'center',
        padding: '48px 24px',
        color: 'var(--text-secondary)',
        fontSize: '15px',
        background: 'var(--surface)',
        border: '1px dashed var(--border)',
        borderRadius: '12px',
      })}
    >
      タスクがありません。上のフォームから追加してください。
    </div>
  )
}
