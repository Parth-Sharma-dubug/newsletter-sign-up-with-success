import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Newsletter from './components/newsletter.jsx'
import Success from './components/success.jsx'

const router=createBrowserRouter([
  {
    path:'/',
    element:<Newsletter/>
  },
  {
    path:'/success',
    element:<Success/>
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>,
)
