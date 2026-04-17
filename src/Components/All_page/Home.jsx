import React from 'react'
import { UseTodoContext } from '../Context/CreateContex'
import HomeCard from './HomeCard'

const Home = () => {
  const { todo } = UseTodoContext()
  return (
    <div className="grid grid-cols-3 container mx-auto gap-5">
      {todo.map((item) => (
        <HomeCard key={item.id} prod={item} />
      ))}
    </div>
  )
}

export default Home
