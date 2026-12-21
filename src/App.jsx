import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Favorites from './pages/Favorites'
import PNF from './pages/PNF'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'liked', element: <Favorites type="liked" /> },
      { path: 'saved', element: <Favorites type="saved" /> },
      { path: '*', element: <PNF /> },
    ],
  },
])

const App = () => <RouterProvider router={router} />

export default App
