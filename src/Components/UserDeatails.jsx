import React from 'react'
import { useLoaderData, useNavigate } from 'react-router'

const UserDeatails = () => {
  const pramsData = useLoaderData()
  const navigate = useNavigate()

  console.log(pramsData)
  return (
    <div>
      <div>
        <h1>{pramsData.title}</h1>
        <button onClick={() => navigate(-1)} className="btn btn-primary">
          Go back
        </button>
      </div>
    </div>
  )
}

export default UserDeatails
