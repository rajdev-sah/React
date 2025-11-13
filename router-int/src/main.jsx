import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';
import Login from './pages/Login';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard/>,
  },
  {
   path: "/contact", element: <Contact/>
  },
  {path: "/login", element: <Login/> },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)
