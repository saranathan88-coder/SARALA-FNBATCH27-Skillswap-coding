import React from 'react'

// import Css file
import './App.css'

// import hooks
import { createBrowserRouter,RouterProvider,Outlet } from 'react-router-dom'

// import components and pages
import Navbar from './component/Navbar'
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import Browse from './pages/Browse'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddSkills from './pages/AddSkills'
import Footer from './component/Footer'
import ForgetPassword from './pages/ForgetPassword'
import ResetPassword,{userLoader} from './pages/ResetPassword'
import SkillUser from './pages/SkillUser'
import UserSkill from './component/UserSkill'
import Profile from './pages/Profile'

import ProtectedRoute from './pages/ProtectedRoute'

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,

    children: [
      {
        index: true,
        element: <Login />
      },

      {
        path: "/home",
        element: <Home />
      },

      {
        path: "/browse",
        element: <Browse />
      },

      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        )
      },

      {
        path: "/skills",
        element: (
          <ProtectedRoute>
            <AddSkills />
          </ProtectedRoute>
        )
      },

      {
        path: "/userskill/:id",
        element: <UserSkill />
      },

      {
        path: "/forget",
        element: <ForgetPassword />
      },

      {
        path: "/reset",
        element: <ResetPassword />
      },

      {
        path: "/login",
        element: <Login />
      },

      {
        path: "/signup",
        element: <SignUp />
      },

      {
        path: "/profile",
        element: <Profile />
      },

      {
        path: "/about",
        element: <About />
      },

      {
        path: "/contact",
        element: <Contact />
      },

      {
        path: "/reset/:email",
        element: <ResetPassword />,
        loader: userLoader
      }
    ]
  }
]);

const App = () => {
  // <AuthProvider>
  // <App />
  // </AuthProvider>
  return <RouterProvider router={router}></RouterProvider>
}

export default App