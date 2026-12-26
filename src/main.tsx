// 3P
import { createRoot } from 'react-dom/client'
import "@cloudscape-design/global-styles/index.css"
import { createBrowserRouter, RouterProvider } from 'react-router'
// 1P
import Home from './pages/home/home'
import { AppLayoutToolbarWithLeftDrawerAndNoToolbar } from                './pages/app-layout-toolbar-with-left-drawer-and-no-toolbar'
import { AppLayoutToolbarWithLeftDrawerSideNavigationAndNoToolbar } from  "./pages/app-layout-toolbar-with-left-drawer-side-navigation-and-no-toolbar"
import { AppLayoutWithLeftDrawerAndNoToolbar } from './pages/app-layout-with-left-drawer-and-no-toolbar'
import { AppLayoutWithLeftDrawerSideNavigationAndNoToolbar } from './pages/app-layout-with-left-drawer-side-navigation-and-no-toolbar'

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "app-layout-toolbar-with-left-drawer-and-no-toolbar", element: <AppLayoutToolbarWithLeftDrawerAndNoToolbar /> },
  { path: "app-layout-toolbar-with-left-drawer-side-navigation-and-no-toolbar", element: <AppLayoutToolbarWithLeftDrawerSideNavigationAndNoToolbar /> },
  { path: "app-layout-with-left-drawer-and-no-toolbar", element: <AppLayoutWithLeftDrawerAndNoToolbar /> },
  { path: "app-layout-with-left-drawer-side-navigation-and-no-toolbar", element: <AppLayoutWithLeftDrawerSideNavigationAndNoToolbar /> },
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
