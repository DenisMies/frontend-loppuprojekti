import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Customers from './components/Customers.tsx'
import Trainings from './components/Trainings.tsx'
import Calendar from './components/Calendar.tsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Customers />
      },
      {
        path: "trainings",
        element: <Trainings />
      },
      {
        path: "calendar",
        element: <Calendar />
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)