import MainLayout from '../Components/MainLayout'
import Home from '../Components/All_page/Home'
import About from '../Components/All_page/About'
import Contact from '../Components/All_page/Contact'
import Login from '../Components/All_page/Login'
import { createBrowserRouter } from 'react-router-dom'
import UserDeatails from '../Components/UserDeatails'
import Custom404Page from '../Components/Eoor'
import Suspen from '../Components/All_page/Suspen'
import All from '../Components/Category/All'
import Other from '../Components/Category/Other'
import Play from '../Components/Category/Play'
import Opi from '../Components/Category/Opi'
import Photo from '../Components/Category/Photo'
import Tec from '../Components/Category/Tec'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    loader: async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos')

        if (!res.ok) {
          throw new Response('Failed to fetch todos', { status: res.status })
        }

        return res.json()
      } catch (err) {
        console.error(err)
        throw new Response('Network error', { status: 500 })
      }
    },
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'about',
        Component: About,
      },
      {
        path: 'contact',
        Component: Contact,
        children: [
          {
            index: true,
            Component: All,
          },
          {
            path: 'other',
            Component: Other,
          },
          {
            path: 'play',
            Component: Play,
          },
          {
            path: 'opi',
            Component: Opi,
          },
          {
            path: 'photo',
            Component: Photo,
          },
          {
            path: 'tec',
            Component: Tec,
          },
        ],
      },
      {
        path: 'login',
        Component: Login,
      },
      {
        path: 'home/:id',
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/todos/${params.id}`),
        Component: UserDeatails,
      },
      {
        path: 'sus',
        Component: Suspen,
      },
    ],
  },
  {
    path: '*',
    element: <Custom404Page />,
  },
])
