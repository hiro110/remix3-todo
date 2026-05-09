import { get, post, route } from 'remix/fetch-router/routes'

export const routes = route({
  assets: get('/assets/*path'),
  home: '/',
  auth: '/auth',
  todos: {
    create: post('/todos'),
    toggle: post('/todos/:id/toggle'),
    destroy: post('/todos/:id/delete'),
  },
})
