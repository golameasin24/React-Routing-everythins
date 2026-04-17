import React from 'react'
import { Link } from 'react-router'

const HomeCard = ({ prod }) => {
  return (
    <div className="text-2xl border border-green-500 rounded-md p-10">
      <h1>{prod.title}</h1>
      <button className="btn btn-primary mt-5">
        <Link to={`/home/${prod.id}`}>More Deatails</Link>
      </button>
    </div>
  )
}

export default HomeCard
