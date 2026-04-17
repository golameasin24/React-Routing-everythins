import React, { use } from 'react'

const SuspensCard = ({ product }) => {
  const data = use(product)
  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <h1>{item.title}</h1>
        </div>
      ))}
    </div>
  )
}

export default SuspensCard
