import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import { Provider } from 'react-redux'
import { Home } from "./pages/Home"
import { About } from './pages/About'
import Shop from './pages/Shop'
import { Contact } from './pages/Contact'
import  Whishlist  from './pages/Whishlist'
import { Cart } from './pages/Cart'
import { Login } from './pages/login/Login'
import  Register  from './pages/login/Register'
import  BookDetails  from "./pages/BookDetails"
import { CategoryPage } from './pages/CategoryPage'
import { Return } from './pages/Return'
import { TermsOfUse } from './pages/TermsOfUse'
import { Checkout } from './pages/CheckOut'
import UserProfile from './pages/UserProfile'

export const App = () => {
  const Routing = createBrowserRouter(
    [
      {
        path: "/", element: <Layout />,
        children: [
          {
            index: true, element: <Home />
          },
          {
            path: "about", element: <About />
          },
          {
            path: "shop", element: <Shop />
          },
          {
            path: "bookdetails/:id", element: <BookDetails />
          },
          {
            path: "contact", element: <Contact />
          },
          {
            path: "whishlist", element: <Whishlist />
          },
          {
            path: "cart", element: <Cart />
          },
          {
            path: "checkout", element: <Checkout />
          },
          {
            path: "login", element: <Login />
          },
          {
            path: "register", element: <Register />
          },
          {
            path: "userprofile", element: <UserProfile />
          },
          {
            path: "return", element: <Return />
          },
          {
            path: "termsofuse", element: <TermsOfUse />
          },
          {
            path: "/category/:categoryName",
            element: <CategoryPage />
          }
        ]

      }
    ]
  )
  return (
    

    <RouterProvider router={Routing} />

  )
}
