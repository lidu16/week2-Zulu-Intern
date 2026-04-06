import { createRouter, createRoute, createRootRoute } from '@tanstack/react-router'
import Home from '../pages/Home'
import Browse from '../pages/Browse'
import Vault from '../pages/Vault'
import { RootLayout } from './RootLayout'

// Root route (main parent)
const rootRoute = createRootRoute({
  component: RootLayout,
})

// Child routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
})

const browseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/browse',
  component: Browse,
})

const vaultRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vault',
  component: Vault,
})

// Combine routes
const routeTree = rootRoute.addChildren([
  homeRoute,
  browseRoute,
  vaultRoute,
])

// Create router
export const router = createRouter({
  routeTree,
})
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}