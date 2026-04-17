import React, { Suspense } from 'react'
import SuspensCard from '../SuspensCard'

// lazy import

const getData = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  const data = await res.json()
  return data
}

const Suspen = () => {
  const product = getData()
  console.log(product)

  return (
    <div>
      <Suspense fallback={<h1>Loading Component...</h1>}>
        <SuspensCard product={product} />
      </Suspense>
    </div>
  )
}

export default Suspen
