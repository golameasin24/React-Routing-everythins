import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import { Outlet, useLoaderData, useNavigation } from 'react-router-dom'
import { TodoContext } from './Context/CreateContex'

const MainLayout = () => {
  const navigation = useNavigation()
  const [todo, setTodo] = useState([])

  const data = useLoaderData()

  useEffect(() => {
    setTodo(data)
  }, [data])

  return (
    <div>
      <TodoContext.Provider value={{ todo, setTodo }}>
        <NavBar />
        {navigation.state === 'loading' ? <p>Loading...</p> : null}
        <Outlet />
        <footer />
      </TodoContext.Provider>
    </div>
  )
}

export default MainLayout
