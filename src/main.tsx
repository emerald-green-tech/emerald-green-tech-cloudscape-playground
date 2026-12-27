// 3P
import { createRoot } from 'react-dom/client'
import "@cloudscape-design/global-styles/index.css"
import './global.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import type { ComponentType } from 'react'

// We're lazy-loading every route here, which keeps global actions like drawer registration and styling limited to the
// pages that use those actions. This comes with a performance penalty and probably wouldn't be used in a production
// application, but it is a reasonable approach for a demo website.
const pageModules = import.meta.glob<{ Page: ComponentType }>('./pages/*.tsx')

const router = createBrowserRouter(
  Object.entries(pageModules).map(([modulePath, loadPage]) => {
    const pagePath = modulePath
      .replace('./pages/', '')
      .replace(/\.tsx$/, '')
    const routePath =
      pagePath === 'home' ? '/' :
      pagePath === '404' ? '*' :
      pagePath

    return {
      path: routePath,
      lazy: async () => {
        const { Page } = await loadPage()
        return { Component: Page }
      },
    }
  }),
)

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
