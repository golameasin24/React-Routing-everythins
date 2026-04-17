import React from 'react'

import { navRoute } from '../routes/pathData'
import { Link } from 'react-router'

const NavBar = () => {
  return (
    <>
      <div className="flex justify-between container mx-auto mt-20">
        <div>
          <img className="w-15 h-15 " src="/favicon.svg" alt="" />
        </div>
        <div className="flex justify-between gap-5">
          {navRoute.map((route) => {
            return (
              <div key={route.id}>
                <ul>
                  <li>
                    <Link to={route.link}>{route.path}</Link>
                  </li>
                </ul>
              </div>
            )
          })}
        </div>
        <div>
          <button>
            <Link to="/login"> Login</Link>
          </button>
        </div>
      </div>
    </>
  )
}

export default NavBar
